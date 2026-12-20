import { can, canAssign, capabilities, categories, roles, statuses } from './content.mjs';
import { accountPage, authLink, forum, home, layout, messagePage, newTopic, panel, publicView, signIn, topicView, vote } from './views.mjs';
import { minecraftStatus } from './status.mjs';

const titles = { '/modes': 'Gamemodes', '/status': 'Status', '/rules': 'Rules', '/staff': 'Staff', '/about': 'About' };
const redirects = { '/progress': '/status', '/standing': '/rules', '/members': '/forum', '/recruitment': '/staff', '/apply': '/#server-address' };
const oneWeek = 7 * 24 * 60 * 60 * 1000;
const encoder = new TextEncoder();
const hex = (bytes) => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
const hash = async (value) => hex(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
const random = (size) => hex(crypto.getRandomValues(new Uint8Array(size)));
const id = () => crypto.randomUUID();
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const userName = /^[a-zA-Z0-9_-]{3,28}$/;
const maxBody = 50000;
const reports = {
  'role-updated': 'Staff role saved.',
  'status-updated': 'The public Status page has been updated.',
  'topic-updated': 'Forum moderation change saved.',
  'poll-published': 'The poll is open on the Vote page.',
  'poll-closed': 'The poll is closed and its results are public.',
  'profile-updated': 'Your guild display name has been saved.'
};

class RequestError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export async function passwordHash(password, salt = random(16)) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: encoder.encode(salt), iterations: 600000, hash: 'SHA-256' }, key, 256);
  return `${salt}:${hex(bits)}`;
}

function equalHash(left, right) {
  let result = left.length ^ right.length;
  for (let index = 0; index < left.length; index++) result |= left.charCodeAt(index) ^ (right.charCodeAt(index) || 0);
  return result === 0;
}

function response(body, type, status = 200, extra = {}) {
  return new Response(body, { status, headers: {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; form-action 'self'; base-uri 'none'; object-src 'none'",
    ...extra
  } });
}

function redirect(path, cookie, status = 303) {
  return new Response(null, { status, headers: { Location: path, 'Cache-Control': 'no-store', ...(cookie ? { 'Set-Cookie': cookie } : {}) } });
}

function nextPath(path, fallback = '/forum') {
  return typeof path === 'string' && /^\/(?:[a-z0-9/_-]+)?$/.test(path) && !path.startsWith('//') ? path : fallback;
}

function sessionId(request) {
  return request.headers.get('cookie')?.match(/(?:^|;\s*)bg_session=([a-f0-9]{64})(?:;|$)/)?.[1];
}

function cookie(token, request, age = oneWeek / 1000) {
  return `bg_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${new URL(request.url).protocol === 'https:' ? '; Secure' : ''}`;
}

async function who(request, db, mode, ownerEmail) {
  if (mode === 'hosted') {
    const identity = request.headers.get('oai-authenticated-user-id');
    if (!identity) return null;
    const accountId = `site:${identity}`;
    const known = await db.get('SELECT id, username, role FROM users WHERE id = ?', accountId);
    const email = request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
    const isOwner = !!(ownerEmail && email === ownerEmail.trim().toLowerCase());
    if (known && (!isOwner || known.role === 'owner')) return known;
    if (known) {
      await db.run("UPDATE users SET role = 'owner' WHERE id = ? AND NOT EXISTS (SELECT 1 FROM users WHERE role = 'owner')", accountId);
    } else {
      const suffix = (await hash(identity)).slice(0, 10);
      await db.run(`INSERT INTO users (id, username, role, created)
        VALUES (?, ?, CASE WHEN ? = 1 AND NOT EXISTS (SELECT 1 FROM users WHERE role = 'owner') THEN 'owner' ELSE 'member' END, ?)
        ON CONFLICT(id) DO NOTHING`, accountId, `Guild member · ${suffix}`, Number(isOwner), Date.now());
    }
    return db.get('SELECT id, username, role FROM users WHERE id = ?', accountId);
  }
  const token = sessionId(request);
  return token ? db.get('SELECT u.id, u.username, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE token = ? AND expires > ?', await hash(token), Date.now()) : null;
}

async function bodyFields(request) {
  const url = new URL(request.url);
  if (request.headers.get('origin') !== url.origin || request.headers.get('sec-fetch-site') === 'cross-site') throw new RequestError('Submit the form from the guild website.', 403);
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) throw new RequestError('Submit the form using the guild website.', 415);
  if (Number(request.headers.get('content-length')) > maxBody || !request.body) throw new RequestError('That form is too large.', 413);
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let content = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBody) {
      void reader.cancel();
      throw new RequestError('That form is too large.', 413);
    }
    content += decoder.decode(value, { stream: true });
  }
  return new URLSearchParams(content + decoder.decode());
}

function field(form, name, length, minimum = 1) {
  const value = form.get(name)?.trim() ?? '';
  if (value.length < minimum || value.length > length) throw new RequestError('Check the required fields and their length.');
  return value;
}

async function rateLimit(db, label, key, limit, window) {
  const now = Date.now();
  const result = await db.get(`INSERT INTO auth_limits (key, hits, reset) VALUES (?, 1, ?)
    ON CONFLICT(key) DO UPDATE SET hits = CASE WHEN reset <= ? THEN 1 ELSE MIN(?, hits + 1) END,
    reset = CASE WHEN reset <= ? THEN excluded.reset ELSE reset END RETURNING hits`, await hash(`${label}:${key}`), now + window, now, limit + 1, now);
  if (result.hits > limit) throw new RequestError('Too many attempts. Give it a few minutes and try again.', 429);
}

async function login({ request, db, form, signup, client }) {
  const username = field(form, 'username', 28, 3);
  const password = form.get('password') ?? '';
  const next = nextPath(form.get('next'));
  if (!userName.test(username) || password.length < 12 || password.length > 128) throw new RequestError('Use a 3–28 character username and a password with 12–128 characters.');
  const now = Date.now();
  await db.run('DELETE FROM auth_limits WHERE reset <= ?', now);
  await rateLimit(db, 'login-ip', client, 30, 5 * 60 * 1000);
  await rateLimit(db, 'login-user', username.toLowerCase(), 8, 5 * 60 * 1000);
  let account = await db.get('SELECT id, password FROM users WHERE username = ?', username);
  if (signup) {
    if (account) throw new RequestError('That username is already in use.', 409);
    const created = await db.get('INSERT INTO users (id, username, password, created) VALUES (?, ?, ?, ?) ON CONFLICT(username) DO NOTHING RETURNING id', id(), username, await passwordHash(password), now);
    if (!created) throw new RequestError('That username is already in use.', 409);
    account = created;
  } else {
    const stored = account?.password;
    const calculated = await passwordHash(password, stored?.split(':')[0] ?? 'a3ece19c882d1fd3a210b2bb239ab122');
    if (!stored || !equalHash(calculated, stored)) throw new RequestError('The username or password is incorrect.', 401);
  }
  const token = random(32);
  await db.run('DELETE FROM sessions WHERE expires <= ?', now);
  await db.run('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)', await hash(token), account.id, now + oneWeek);
  return redirect(next, cookie(token, request));
}

async function getTopics(db, category, hidden = false) {
  return db.all(`SELECT t.id, t.title, t.state, t.created, u.username,
    (SELECT COUNT(*) FROM replies WHERE topic_id = t.id) AS replies FROM topics t
    JOIN users u ON u.id = t.author WHERE (? OR t.state != 'hidden') AND (? IS NULL OR t.category = ?)
    ORDER BY t.created DESC LIMIT 100`, Number(hidden), category, category);
}

async function getPolls(db, account) {
  const polls = await db.all(`SELECT p.*, (SELECT choice FROM ballots WHERE poll_id = p.id AND user_id = ?) AS choice
    FROM polls p ORDER BY p.created DESC LIMIT 100`, account?.id ?? null);
  const tallies = await db.all(`SELECT poll_id, choice, COUNT(*) AS count FROM ballots
    WHERE poll_id IN (SELECT id FROM polls ORDER BY created DESC LIMIT 100) GROUP BY poll_id, choice`);
  const counts = new Map();
  for (const row of tallies) {
    if (!counts.has(row.poll_id)) counts.set(row.poll_id, {});
    counts.get(row.poll_id)[row.choice] = row.count;
  }
  return polls.map(poll => {
    const values = counts.get(poll.id) ?? {};
    return { ...poll, counts: values, total: Object.values(values).reduce((sum, count) => sum + count, 0) };
  });
}

async function panelData(db, section) {
  if (section === 'team') return { users: await db.all('SELECT id, username, role FROM users ORDER BY username') };
  if (section === 'moderate') return { topics: await getTopics(db, null, true) };
  if (section === 'status') return { status: await db.get('SELECT * FROM service_status WHERE id = 1') };
  if (section === 'polls') return { polls: await db.all('SELECT id, question, closed, created FROM polls ORDER BY created DESC LIMIT 100') };
  if (section === 'audit') return { entries: await db.all('SELECT a.message, a.created, u.username FROM audit a JOIN users u ON u.id = a.actor ORDER BY a.created DESC LIMIT 100') };
  return db.get(`SELECT (SELECT COUNT(*) FROM users) AS users,
    (SELECT COUNT(*) FROM topics WHERE state != 'hidden') AS topics, (SELECT COUNT(*) FROM polls WHERE closed = 0) AS polls`);
}

async function auditChange(db, user, mutation, label) {
  const [result] = await db.batch([mutation, [
    'INSERT INTO audit (id, actor, message, created) SELECT ?, ?, ?, ? WHERE changes() > 0',
    id(), user.id, label, Date.now()
  ]]);
  if (!result.changes) throw new RequestError('That item changed or is unavailable. Reload and try again.', 409);
}

async function staffAction(db, path, user, fields) {
  const section = path.split('/')[2];
  if (!capabilities.includes(section) || !can(user.role, section)) throw new RequestError('This tool requires a staff role with access.', 403);
  if (path === '/panel/team') {
    const account = await db.get('SELECT id, username, role FROM users WHERE id = ?', field(fields, 'account', 255));
    const next = field(fields, 'role', 30);
    if (!account || !canAssign(user.role, account.role, next)) throw new RequestError('You can only assign roles below your own.', 403);
    await auditChange(db, user, ['UPDATE users SET role = ? WHERE id = ? AND role = ? AND EXISTS (SELECT 1 FROM users WHERE id = ? AND role = ?)', next, account.id, account.role, user.id, user.role], `Assigned ${roles[next].label} to ${account.username}`);
    return redirect('/panel/team?saved=role-updated');
  }
  if (path === '/panel/moderate') {
    const key = field(fields, 'id', 36);
    const mode = field(fields, 'mode', 20);
    if (mode === 'remove-reply') {
      const reply = field(fields, 'reply', 36);
      await auditChange(db, user, ['DELETE FROM replies WHERE id = ? AND topic_id = ?', reply, key], 'Removed a forum reply');
      return redirect(`/forum/${key}`);
    }
    if (!['open', 'locked', 'hidden'].includes(mode)) throw new RequestError('Choose a valid moderation action.');
    await auditChange(db, user, ['UPDATE topics SET state = ? WHERE id = ?', mode, key], `Set a forum topic to ${mode}`);
    return redirect('/panel/moderate?saved=topic-updated');
  }
  if (path === '/panel/status') {
    const state = field(fields, 'state', 20);
    const note = field(fields, 'note', 500, 0);
    if (!Object.hasOwn(statuses, state)) throw new RequestError('Choose a valid status.');
    await auditChange(db, user, [
      'INSERT INTO service_status (id, state, note, updated) VALUES (1, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET state = excluded.state, note = excluded.note, updated = excluded.updated',
      state, note, Date.now()
    ], `Published service status: ${statuses[state].label}`);
    return redirect('/panel/status?saved=status-updated');
  }
  if (path === '/panel/polls') {
    const question = field(fields, 'question', 140, 4);
    const options = field(fields, 'options', 600).split(/\r?\n/).map(option => option.trim()).filter(Boolean);
    if (options.length < 2 || options.length > 6 || options.some(option => option.length > 90) || new Set(options.map(option => option.toLowerCase())).size !== options.length) {
      throw new RequestError('Enter two to six distinct options of 90 characters or fewer.');
    }
    await auditChange(db, user, ['INSERT INTO polls (id, question, options, created) VALUES (?, ?, ?, ?)', id(), question, JSON.stringify(options), Date.now()], `Published poll: ${question}`);
    return redirect('/panel/polls?saved=poll-published');
  }
  if (path === '/panel/polls/close') {
    await auditChange(db, user, ['UPDATE polls SET closed = 1 WHERE id = ? AND closed = 0', field(fields, 'id', 36)], 'Closed a guild poll');
    return redirect('/panel/polls?saved=poll-closed');
  }
  throw new RequestError('That staff tool could not be found.', 404);
}

export async function handle(request, { db, asset, mode = 'local', client = 'local', ownerEmail }) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, '') || '/';
  const hosted = mode === 'hosted';
  const safe = request.method === 'GET' || request.method === 'HEAD';
  if (safe && path.startsWith('/assets/')) return asset(path, request.method === 'HEAD');
  if (safe && Object.hasOwn(redirects, path)) return redirect(redirects[path], undefined, 302);
  if (safe && path === '/api/status') {
    const result = request.method === 'HEAD' ? null : JSON.stringify(await minecraftStatus());
    return response(result, 'application/json; charset=utf-8');
  }
  let user = null;
  let submittedFields;
  const render = (title, body, status = 200, error) => response(request.method === 'HEAD' ? null : layout({
    path, title, body, user, hosted, error,
    notice: (path.startsWith('/panel/') || path === '/account') && Object.hasOwn(reports, url.searchParams.get('saved')) ? reports[url.searchParams.get('saved')] : null,
    auth: path.startsWith('/panel') || ['/account', '/login', '/register'].includes(path)
  }), 'text/html; charset=utf-8', status);
  try {
    if (!safe && request.method !== 'POST') throw new RequestError('That action is unavailable.', 405);
    user = await who(request, db, mode, ownerEmail);
    const isSignIn = ['/login', '/register'].includes(path);
    const staff = path === '/panel' || path.startsWith('/panel/');
    const account = hosted && path === '/account';
    const switchToAuth = () => redirect(authLink(nextPath(path), hosted), undefined, 302);
    if ((staff || account) && !user) return switchToAuth();
    if (staff && user.role === 'member') throw new RequestError('Your account doesn’t have a staff role yet.', 403);
    const topicId = path.startsWith('/forum/') ? path.slice(7) : '';
    const isTopic = uuid.test(topicId);
    if (!safe) {
      const fields = submittedFields = await bodyFields(request);
      if (isSignIn && !hosted) return await login({ request, db, form: fields, signup: path === '/register', client });
      if (path === '/logout' && !hosted) {
        const token = sessionId(request);
        if (token) await db.run('DELETE FROM sessions WHERE token = ?', await hash(token));
        return redirect('/', cookie('', request, 0));
      }
      if (!user) throw new RequestError('Sign in to continue.', 401);
      if (staff) return await staffAction(db, path, user, fields);
      if (account) {
        const name = field(fields, 'display-name', 28, 3);
        if (!/^[\p{L}\p{N} _-]+$/u.test(name)) throw new RequestError('Use letters, numbers, spaces, underscores, or hyphens.');
        const updated = await db.get('UPDATE OR IGNORE users SET username = ? WHERE id = ? RETURNING id', name, user.id);
        if (!updated) throw new RequestError('That display name is already in use.', 409);
        return redirect('/account?saved=profile-updated');
      }
      if (path === '/forum/new') {
        const category = field(fields, 'category', 20);
        if (!categories.some(item => item.id === category)) throw new RequestError('Choose a forum category.');
        await rateLimit(db, 'topic', user.id, 5, 5 * 60 * 1000);
        const key = id();
        await db.run('INSERT INTO topics (id, category, author, title, body, created) VALUES (?, ?, ?, ?, ?, ?)', key, category, user.id, field(fields, 'title', 100, 3), field(fields, 'body', 5000), Date.now());
        return redirect(`/forum/${key}`);
      }
      if (isTopic) {
        await rateLimit(db, 'reply', user.id, 12, 5 * 60 * 1000);
        const reply = await db.get(`INSERT INTO replies (id, topic_id, author, body, created)
          SELECT ?, id, ?, ?, ? FROM topics WHERE id = ? AND state = 'open' RETURNING id`,
          id(), user.id, field(fields, 'body', 3000), Date.now(), topicId);
        if (!reply) throw new RequestError('This topic is locked or unavailable.', 409);
        return redirect(path);
      }
      if (path === '/vote') {
        const pollId = field(fields, 'poll', 36);
        const choice = field(fields, 'choice', 1);
        if (!/^[0-5]$/.test(choice)) throw new RequestError('Choose a valid poll option.');
        const ballot = await db.get(`INSERT INTO ballots (poll_id, user_id, choice)
          SELECT id, ?, ? FROM polls WHERE id = ? AND closed = 0 AND ? < json_array_length(options)
          ON CONFLICT(poll_id, user_id) DO NOTHING RETURNING poll_id`, user.id, Number(choice), pollId, Number(choice));
        if (!ballot) throw new RequestError('The poll is closed or your vote is already recorded.', 409);
        return redirect('/vote');
      }
      throw new RequestError('That action could not be found.', 404);
    }
    if (isSignIn) {
      const next = nextPath(url.searchParams.get('next'));
      if (user) return redirect(next, undefined, 302);
      if (hosted) return redirect(authLink(next, true), undefined, 302);
      return render(path === '/register' ? 'Create account' : 'Sign in', signIn(path === '/register', next));
    }
    if (account) return render('Profile', accountPage(user));
    if (path === '/' || Object.hasOwn(titles, path)) {
      const status = path === '/' || path === '/status' ? await db.get('SELECT * FROM service_status WHERE id = 1') : null;
      return render(path === '/' ? 'Home' : titles[path], path === '/' ? home(status) : publicView(path, status));
    }
    if (path === '/forum') {
      const requested = url.searchParams.get('category');
      const filter = requested === 'raids' ? 'pvp' : requested;
      const category = categories.some(item => item.id === filter) ? filter : null;
      return render('Forum', forum(user, await getTopics(db, category), category, hosted));
    }
    if (path === '/forum/new') return user ? render('New topic', newTopic()) : switchToAuth();
    if (isTopic) {
      const topic = await db.get("SELECT t.*, u.username FROM topics t JOIN users u ON u.id = t.author WHERE t.id = ? AND t.state != 'hidden'", topicId);
      if (!topic) throw new RequestError('This forum topic could not be found.', 404);
      const replies = await db.all('SELECT r.*, u.username FROM replies r JOIN users u ON u.id = r.author WHERE topic_id = ? ORDER BY r.created LIMIT 500', topicId);
      return render(topic.title, topicView(topic, replies, user, hosted));
    }
    if (path === '/vote') return render('Vote', vote(await getPolls(db, user), user, hosted));
    if (staff) {
      const section = path === '/panel' ? 'overview' : path.slice(7);
      if (section !== 'overview' && !capabilities.includes(section)) throw new RequestError('That staff tool could not be found.', 404);
      if (section !== 'overview' && !can(user.role, section)) throw new RequestError('This tool requires a staff role with access.', 403);
      return render('Staff panel', panel(user, section, await panelData(db, section)));
    }
    throw new RequestError('That guild page could not be found.', 404);
  } catch (error) {
    if (error instanceof RequestError) {
      if (!hosted && ['/login', '/register'].includes(path)) {
        const signup = path === '/register';
        const next = nextPath(submittedFields?.get('next') ?? url.searchParams.get('next'));
        return render(signup ? 'Create account' : 'Sign in', signIn(signup, next), error.status, error.message);
      }
      if (!safe && path === '/forum/new' && user) return render('New topic', newTopic(), error.status, error.message);
      if (hosted && path === '/account' && user) return render('Profile', accountPage(user), error.status, error.message);
      const title = error.status === 404 ? 'Page unavailable' : error.status === 403 ? 'Access restricted' : 'Couldn’t complete that action';
      return render(title, messagePage(title, error.message, user && user.role !== 'member' ? '/panel' : '/'), error.status);
    }
    console.error('Balance Guild request failed:', error);
    return render('Temporarily unavailable', messagePage('Temporarily unavailable', 'The guild website couldn’t load this page. Please try again soon.'), 500);
  }
}
