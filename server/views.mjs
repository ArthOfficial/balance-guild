import { aboutPillars, can, canAssign, categories, discord, gameModes, nav, roles, rules, serverAddress, staffLeaders, staffTeams, statuses, store, youtube } from './content.mjs';

const shapes = {
  crest: '<path d="m12 2 8.5 5v10L12 22l-8.5-5V7L12 2Z"/><path d="M8 8h6l2 2-2 2H8m0-4v8h6l2-2-2-2"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  swords: '<path d="m3 3 4 .5 12.5 12.5-3 3L4 7l-1-4Zm18 0-4 .5-4.2 4.2m-2.6 2.6L4.5 16l3 3 4.1-4.1M3 21l4-4m10 0 4 4m-6.5-5.5 4 4m-13 0 4-4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01m3-9h6m-6 9h6"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M15 3.2a4 4 0 0 1 0 7.6"/><circle cx="9" cy="7" r="4"/>',
  forum: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-3 2V11.5A7.5 7.5 0 0 1 9.5 4h3a7.5 7.5 0 0 1 7.5 7.5Z"/><path d="M7 10h8m-8 4h5"/>',
  rules: '<path d="M4 19V5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1 0-4h13M8 7h7m-7 4h6"/>',
  pulse: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  vote: '<path d="m5 14 2-4h3m5 0h2l2 4M3 14h18v7H3zM9 6l3 3 6-6"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  discord: '<path d="M8 6a12 12 0 0 0-4 1.7c-1.3 2.1-2 4.4-2 7.1A13 13 0 0 0 7 18l1-2m8-10a12 12 0 0 1 4 1.7c1.3 2.1 2 4.4 2 7.1a13 13 0 0 1-5 3.2l-1-2M6.5 15c3.5 2 7.5 2 11 0"/><path d="M9 12h.01m6 0h.01" stroke-width="3"/>'
};

export const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const e = escapeHtml;
const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
const brand = () => `<a class="brand" href="/" aria-label="Balance Guild home"><img class="brand-mark" src="/assets/guild-icon.png" width="64" height="64" alt=""><strong>Balance<span> Guild</span></strong></a>`;
const button = (label, href, kind = 'primary', glyph) => `<a class="button ${kind}" href="${e(href)}"${href.startsWith('https://') ? ' target="_blank" rel="noopener"' : href.startsWith('/signin-with-chatgpt') ? ' target="_top"' : ''}>${glyph ? icon(glyph, 18) : ''}${e(label)}</a>`;
const copyButton = (label = 'Copy server IP', kind = 'primary') => `<button class="button ${kind}" type="button" data-copy-address="${serverAddress}"><span class="copy-symbol">${icon('copy', 18)}${icon('check', 18)}</span><span data-copy-label>${label}</span></button>`;
const submit = (label, kind = 'primary') => `<button class="button ${kind}" type="submit">${e(label)}</button>`;
const hidden = (name, value) => `<input type="hidden" name="${e(name)}" value="${e(value)}">`;
const form = (action, fields, className = '') => `<form class="${className}" method="post" action="${action}">${fields}</form>`;
const date = (value) => `<time datetime="${new Date(value).toISOString()}">${new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(value)}</time>`;
const badge = (text, tone = 'violet') => `<span class="badge tone-${tone}">${e(text)}</span>`;
const textBox = (label, name, max, hint = '', value = '') => `<label class="field">${label}<input name="${name}" required maxlength="${max}" value="${e(value)}"${hint ? ` placeholder="${e(hint)}"` : ''}></label>`;
const longBox = (label, name, max, placeholder = '', value = '', required = true) => `<label class="field">${label}<textarea name="${name}" maxlength="${max}" rows="4" placeholder="${e(placeholder)}"${required ? ' required' : ''}>${e(value)}</textarea></label>`;
const select = (label, name, entries, selected) => `<label class="field">${label}<select name="${name}">${entries.map(([key, label]) => `<option value="${e(key)}"${key === selected ? ' selected' : ''}>${e(label)}</option>`).join('')}</select></label>`;
const empty = (title, description) => `<div class="empty"><h3>${e(title)}</h3><p>${e(description)}</p></div>`;
const page = (title, description, body, glyph) => `<section class="page-head"><div class="wrap page-intro"><span class="page-symbol icon-box">${icon(glyph, 25)}</span><h1>${title}</h1>${description ? `<p class="lede">${description}</p>` : ''}</div></section><div class="wrap page-body">${body}</div>`;

export function layout({ path, title, body, user, hosted, error, notice, auth = false }) {
  const active = path.startsWith('/forum/') ? '/forum' : path;
  const panelLabel = user && user.role !== 'member' ? 'Staff panel' : 'Staff login';
  return `<!doctype html><html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000"><meta name="description" content="Balance Guild is a Minecraft PvP practice server for Duels, Manhunt, FFA, and Crystal PvP.">
  ${auth ? '<meta name="robots" content="noindex, nofollow">' : ''}
  <title>${e(title === 'Home' ? 'Balance Guild | Minecraft PvP Practice' : `${title} | Balance Guild`)}</title>
  <link rel="icon" href="/assets/guild-icon.png" type="image/png" sizes="64x64"><link rel="stylesheet" href="/assets/site.css?v=4">
  ${path === '/' ? '<link rel="preload" href="/assets/barlow-heading.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/assets/night-shore.png" as="image">' : ''}
  <script src="/assets/site.js?v=3" defer></script></head><body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top"><div class="wrap top-inner">${brand()}
  <button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Open navigation">${icon('menu')}</button>
  <nav class="nav" id="main-nav" aria-label="Main navigation">${nav.map(([url, label]) => `<a href="${url}"${url.startsWith('https://') ? ' target="_blank" rel="noopener"' : ''}${url === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  <a class="staff-link" href="/panel"${path.startsWith('/panel') ? ' aria-current="page"' : ''}>${icon('lock', 16)}<span>${panelLabel}</span></a>
  </div></header>
  <main id="main" tabindex="-1">${error ? `<div class="wrap flash error" role="alert">${e(error)}</div>` : ''}${notice ? `<div class="wrap flash" role="status">${e(notice)}</div>` : ''}${body}</main>
  <footer class="footer"><div class="wrap footer-main">${brand()}<nav aria-label="Server resources"><a href="/modes">Gamemodes</a><a href="/status">Status</a><a href="/rules">Rules</a><a href="/staff">Staff</a><a href="/about">About</a><a href="${store}" target="_blank" rel="noopener">Store</a><a href="${youtube}" target="_blank" rel="noopener">YouTube</a><a href="/forum">Forum</a><a href="/vote">Vote</a></nav><a class="footer-discord" href="${discord}" target="_blank" rel="noopener">${icon('discord', 18)} Discord</a></div>
  <div class="wrap footer-bottom"><span>Balanced Guild 4.0 · Est. 2022 · <code class="server-ip">${serverAddress}</code></span>${user ? `<span class="account">${hosted ? '<a href="/account">Profile</a><a href="/signout-with-chatgpt?return_to=/" target="_top">Sign out</a>' : e(user.username) + form('/logout', submit('Sign out', 'text'))}</span>` : ''}</div></footer>
  </body></html>`;
}

function statusLabel(state) {
  const { label, tone } = statuses[state] ?? statuses.unknown;
  return `<span class="service-label tone-${tone}"><span class="status-dot" aria-hidden="true"></span>${label}</span>`;
}

export function home(status) {
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero-inner">
      <div class="hero-intro">
        <h1 id="hero-title">Balance Guild</h1>
        <p class="hero-subtitle">Minecraft PvP practice</p>
        <p class="hero-description">Pick a kit, queue for a fight, and sharpen your mechanics.</p>
      </div>
      <div class="hero-play">
        <section class="connect-card" aria-label="Join the Minecraft server" data-connection data-copy-group>
          <div class="connect-foot"><span>Java Edition</span><span class="connection-label" data-probe-state role="status">Checking…</span></div>
          <div class="address"><code class="server-ip" id="server-address">${serverAddress}</code>${copyButton('Copy IP')}</div>
          <span class="copy-feedback" data-copy-feedback role="status"></span>
        </section>
        <div class="actions hero-actions">${button('Explore 4.0 Modes', '/modes', 'outline', 'swords')}${button('Cosmetics Store', store, 'outline', 'spark')}${button('Join Discord', discord, 'quiet', 'discord')}</div>
      </div>
    </div>
  </section>
  <div class="wrap hub">
    <section class="community" aria-labelledby="modes-title">
      <div class="section-head"><h2 id="modes-title">What's in Balanced 4.0</h2><p>Duels, Custom Arcade, Guild Wars, FFA &amp; RTP, and Crystal PvP — zero pay-to-win.</p></div>
      <div class="mode-list">${gameModes.map(({sprite, name, command, description, tone}) => `<article class="mode tone-${tone}"><span class="mode-icon"><img src="/assets/mode-${sprite}.png" width="16" height="16" alt=""></span><div><h3>${name}</h3><p><code>${e(command)}</code> — ${description}</p></div></article>`).join('')}</div>
    </section>
    <div class="server-strip"><div>${icon('pulse', 18)}<span>19.9+ TPS target · Cosmetics-only store, zero P2W · Est. 2022</span></div>${status && status.state !== 'unknown' ? `<a class="staff-update" href="/status">Staff update ${statusLabel(status.state)}</a>` : ''}</div>
  </div>`;
}

export function publicView(path, status) {
  if (path === '/modes') return page('Balanced 4.0 Gamemodes', 'Everything in Balanced 4.0. Pick a mode or run the command in-game on balancedguild.com.', `<div class="mode-list">${gameModes.map(({sprite, name, command, description, tone}) => `<article class="mode tone-${tone}"><span class="mode-icon"><img src="/assets/mode-${sprite}.png" width="16" height="16" alt=""></span><div><h3>${name}</h3><p><code>${e(command)}</code></p><p>${description}</p></div></article>`).join('')}</div><div class="actions spaced">${button('Cosmetics Store (No P2W)', store, 'outline', 'spark')}${button('Server status', '/status', 'outline', 'pulse')}</div>`, 'swords');
  if (path === '/about') return page('About BalancedGuild', 'BalancedGuild (Est. 2022) is a 1.21+ Java Minecraft PvP & Arcade server built around fair fights, clean arenas, and zero pay-to-win.', `<div class="card-grid">${aboutPillars.map(item => `<article class="card person"><h3>${e(item.title)}</h3><p>${e(item.detail)}</p></article>`).join('')}</div><div class="actions spaced">${button('Explore 4.0 Modes', '/modes', 'outline', 'swords')}${button('Cosmetics Store', store, 'outline', 'spark')}${button('Join Discord', discord, 'outline', 'discord')}</div>`, 'crest');
  if (path === '/status') return page('Server status', 'Check the Minecraft connection and see updates from the team.', `<div class="stack status-stack">
    <section class="card status-card" data-copy-group><div class="status-top"><span class="icon-box">${icon('server', 22)}</span><div><h2>Minecraft server</h2><code class="server-ip">${serverAddress}</code></div>${copyButton('Copy IP', 'outline')}</div><span class="copy-feedback" data-copy-feedback role="status"></span>
      <dl class="connection-grid" data-connection><div><dt>Java connection</dt><dd data-probe-state role="status">Checking…</dd><noscript>Enable JavaScript to run the connection check.</noscript></div><div><dt>Players online</dt><dd data-probe-players>—</dd></div><div><dt>Target TPS</dt><dd>19.9+ TPS · Port 25565</dd></div></dl>
    </section>
    <section class="card status-card"><div class="status-top"><span class="icon-box">${icon('pulse', 22)}</span><div><h2>Staff updates</h2><p>${e(status?.note || 'No service update has been published yet.')}</p></div>${statusLabel(status?.state)}</div>${status ? `<p class="muted status-date">Updated ${date(status.updated)}</p>` : ''}</section>
    </div>`, 'pulse');
  if (path === '/rules') return page('Server rules', 'Read once so you do not get muted or banned later. These rules apply in-game, in the forum, and on Discord.', `<div class="card rule-list">${rules.map(({title, detail}, index) => `<details${index === 0 ? ' open' : ''}><summary>${title}<span aria-hidden="true"></span></summary><p>${detail}</p></details>`).join('')}</div><div class="actions spaced">${button('Appeals on Discord', discord, 'outline', 'discord')}</div>`, 'rules');
  if (path === '/staff') return page('Owner & Management', 'The owners, developers, and teams behind BalancedGuild.', `<div class="card-grid">${staffLeaders.map(leader => `<article class="card person"><span class="icon-box">${icon('crest', 22)}</span><h3>${e(leader.name)}</h3><p><strong>${e(leader.role)}</strong> · IGN: <code>${e(leader.ign)}</code></p><p>${e(leader.bio)}</p><div class="actions">${button(leader.linkLabel, leader.linkUrl, 'outline')}</div></article>`).join('')}</div><div class="card-grid spaced">${staffTeams.map(team => `<article class="card person"><span class="icon-box">${icon(team.icon, 22)}</span><h3>${team.name}</h3><p>${team.description}</p><div class="role-list">${team.roles.map(role => badge(role, 'neutral')).join('')}</div></article>`).join('')}</div><div class="actions spaced">${button('Support on Discord', discord, 'outline', 'discord')}${button('Staff panel', '/panel', 'outline', 'lock')}</div>`, 'users');
}

export function signIn(signup, next) {
  const act = signup ? 'Create account' : 'Sign in';
  return page(act, signup ? 'Create a guild website account to post in the forum and vote.' : 'Access community discussions, polls, and staff tools for your role.', `<section class="card auth-card">${form(signup ? '/register' : '/login', `${hidden('next', next)}<label class="field">Username<input name="username" autocomplete="username" required minlength="3" maxlength="28"></label><label class="field">Password<input type="password" name="password" required minlength="12" maxlength="128" autocomplete="${signup ? 'new-password' : 'current-password'}"></label>${signup ? '<p class="muted">Use at least 12 characters.</p>' : ''}${submit(act)}`, 'form-stack')}<p class="auth-alt">${signup ? 'Already have an account?' : 'New to the guild website?'} <a href="/${signup ? 'login' : 'register'}?next=${encodeURIComponent(next)}">${signup ? 'Sign in' : 'Create an account'}</a></p></section>`, 'lock');
}

export function forum(user, topics, category, hosted) {
  return page('Forum', 'Discuss PvP, share ideas, and meet other players.', `
    <div class="community-layout"><aside class="card sidebar" aria-label="Forum categories"><h2>Categories</h2>
    <a href="/forum"${!category ? ' aria-current="page"' : ''}>${icon('forum')} All discussions</a>
    ${categories.map(item => `<a href="/forum?category=${item.id}"${category === item.id ? ' aria-current="page"' : ''}>${icon(item.icon)} ${item.title}</a>`).join('')}</aside>
    <section class="card discussion"><div class="panel-heading"><div><h2>${categories.find(item => item.id === category)?.title ?? 'Recent discussions'}</h2><p>${categories.find(item => item.id === category)?.description ?? 'Browse the latest posts from the guild.'}</p></div>${user ? button('New topic', '/forum/new', 'primary') : button('Sign in to post', authLink('/forum', hosted), 'outline', 'lock')}</div>
    ${topics.length ? `<div class="stack">${topics.map(item => `<a class="list-item topic-link" href="/forum/${item.id}"><div><h3>${e(item.title)}</h3><p>${e(item.username)} · ${date(item.created)}</p></div><span>${item.replies} ${item.replies === 1 ? 'reply' : 'replies'}</span></a>`).join('')}</div>` : empty('No discussions yet', 'Start a topic to get the conversation going.')}</section></div>`, 'forum');
}

export function authLink(next, hosted) {
  return hosted ? `/signin-with-chatgpt?return_to=${encodeURIComponent(next)}` : `/login?next=${encodeURIComponent(next)}`;
}

export function newTopic() {
  return page('New topic', 'Choose a category and invite the guild into the conversation.', `<section class="card article">${form('/forum/new', `${select('Category', 'category', categories.map(({id, title}) => [id, title]))}${textBox('Title', 'title', 100)}${longBox('Message', 'body', 5000)}<div class="actions">${submit('Post topic')}${button('Cancel', '/forum', 'outline')}</div>`, 'form-stack')}</section>`, 'forum');
}

export function accountPage(user) {
  return page('Guild profile', 'Choose the name members will see on your forum posts.', `<section class="card auth-card"><p class="muted">Current display name: ${e(user.username)}</p>${form('/account', textBox('Display name', 'display-name', 28, 'Your guild or character name', user.username.startsWith('Guild member · ') ? '' : user.username) + submit('Save profile'), 'form-stack spaced')}</section>`, 'users');
}

export function topicView(topic, replies, user, hosted) {
  const path = `/forum/${topic.id}`;
  const posts = [topic, ...replies].map((post, index) => `<article class="card post"><div class="post-by"><strong>${e(post.username)}</strong> ${date(post.created)}</div><p>${e(post.body)}</p>${index && user && can(user.role, 'moderate') ? form('/panel/moderate', hidden('id', topic.id) + hidden('reply', post.id) + hidden('mode', 'remove-reply') + submit('Remove reply', 'text')) : ''}</article>`).join('');
  return page(e(topic.title), topic.state === 'locked' ? 'This discussion is locked.' : (categories.find(item => item.id === topic.category)?.title ?? 'Guild discussion'), `<a class="back-link" href="/forum">Back to forum</a><div class="stack">${posts}</div>${topic.state === 'open' ? `<section class="card article spaced"><h2>Reply</h2>${user ? form(path, longBox('Your message', 'body', 3000) + submit('Post reply'), 'form-stack') : button('Sign in to reply', authLink(path, hosted), 'outline', 'lock')}</section>` : ''}`, 'forum');
}

export function vote(polls, user, hosted) {
  return page('Vote', 'Have a say in guild decisions and see the results of past polls.', `<div class="stack">${polls.map(poll => {
    const options = JSON.parse(poll.options);
    const voted = poll.choice !== null;
    const results = voted || poll.closed;
    return `<article class="card article poll"><div class="panel-heading"><h2>${e(poll.question)}</h2>${badge(poll.closed ? 'Closed' : 'Open', poll.closed ? 'neutral' : 'green')}</div>
      ${results ? `<p class="muted">${poll.total} ${poll.total === 1 ? 'vote' : 'votes'}${voted ? ' · Your vote is recorded' : ''}</p><ul class="results">${options.map((option, index) => {
        const count = poll.counts[index] || 0;
        return `<li><div><span>${e(option)}${poll.choice === index ? ' · Your vote' : ''}</span><strong>${count}</strong></div><progress max="${Math.max(1, poll.total)}" value="${count}" aria-label="${e(option)}"></progress></li>`;
      }).join('')}</ul>` : user ? form('/vote', hidden('poll', poll.id) + `<fieldset><legend>Choose one option</legend>${options.map((option, index) => `<label class="choice"><input type="radio" name="choice" value="${index}" required> ${e(option)}</label>`).join('')}</fieldset>` + submit('Cast vote'), 'form-stack') : button('Sign in to vote', authLink('/vote', hosted), 'outline', 'lock')}
      </article>`;
  }).join('') || `<div class="card">${empty('No polls published yet', 'Guild polls will appear here when staff open voting.')}</div>`}</div>`, 'vote');
}

export function panel(user, section, data) {
  const tabs = [['overview', 'Overview', 'crest'], ['team', 'Team roles', 'users'], ['moderate', 'Moderation', 'forum'], ['status', 'Service status', 'pulse'], ['polls', 'Polls', 'vote'], ['audit', 'Activity log', 'rules']].filter(([key]) => key === 'overview' || can(user.role, key));
  const sections = {
    overview: () => `<div class="panel-heading"><div><h2>Welcome, ${e(user.username)}</h2><p>Use the tools available to your staff role.</p></div>${badge(roles[user.role].label)}</div><div class="panel-stats"><div><strong>${data.users}</strong><span>Accounts</span></div><div><strong>${data.topics}</strong><span>Visible topics</span></div><div><strong>${data.polls}</strong><span>Open polls</span></div></div>`,
    team: () => `<div class="panel-heading"><div><h2>Team roles</h2><p>Assign roles to existing website accounts below your own level.</p></div></div><div class="table-scroll"><table><thead><tr><th>Account</th><th>Current role</th><th>Change role</th></tr></thead><tbody>${data.users.map(person => `<tr><td>${e(person.username)}</td><td>${badge(roles[person.role].label)}</td><td>${canAssign(user.role, person.role, 'member') ? form('/panel/team', hidden('account', person.id) + select('Role', 'role', Object.entries(roles).filter(([key]) => canAssign(user.role, person.role, key)).map(([key, role]) => [key, role.label]), person.role) + submit('Save', 'outline'), 'inline-form') : '—'}</td></tr>`).join('')}</tbody></table></div><h3 class="stack-title">Role permissions</h3><div class="permissions">${Object.values(roles).filter(role => role.rank > 0).map(role => `<div><strong>${role.label}</strong><span>${role.rank >= roles.admin.rank ? 'All staff tools' : role.grants.map(key => tabsLabel[key]).join(', ') || 'Staff overview'}</span></div>`).join('')}</div>`,
    moderate: () => `<div class="panel-heading"><div><h2>Forum moderation</h2><p>Lock replies or hide discussions from the public forum.</p></div></div><div class="stack">${data.topics.map(topic => `<div class="list-item mod-item"><div><h3>${topic.state === 'hidden' ? e(topic.title) : `<a href="/forum/${topic.id}">${e(topic.title)}</a>`}</h3><p>${e(topic.username)} · ${e(topic.state)}</p></div><div class="actions">${(topic.state === 'hidden' ? [['open', 'Restore']] : [[topic.state === 'locked' ? 'open' : 'locked', topic.state === 'locked' ? 'Unlock' : 'Lock'], ['hidden', 'Hide']]).map(([mode, label]) => form('/panel/moderate', hidden('id', topic.id) + hidden('mode', mode) + submit(label, 'outline'))).join('')}</div></div>`).join('') || empty('No topics to moderate', 'New forum discussions will appear here.')}</div>`,
    status: () => `<div class="panel-heading"><div><h2>Service status</h2><p>Publish a status on the public Status page.</p></div>${statusLabel(data.status?.state)}</div>${form('/panel/status', select('Current state', 'state', Object.entries(statuses).map(([key, item]) => [key, item.label]), data.status?.state) + longBox('Public update', 'note', 500, 'What should players know?', data.status?.note ?? '', false) + submit('Publish status'), 'form-stack')}`,
    polls: () => `<div class="panel-heading"><div><h2>Guild polls</h2><p>Publish a question with two to six options, one option per line.</p></div></div>${form('/panel/polls', textBox('Question', 'question', 140) + longBox('Voting options', 'options', 600, 'First option\nSecond option') + submit('Publish poll'), 'form-stack')}<h3 class="stack-title">Published polls</h3><div class="stack">${data.polls.map(poll => `<div class="list-item"><div><h3>${e(poll.question)}</h3><p>${poll.closed ? 'Closed' : 'Open'} · ${date(poll.created)}</p></div>${poll.closed ? '' : form('/panel/polls/close', hidden('id', poll.id) + submit('Close poll', 'outline'))}</div>`).join('') || empty('No polls yet', 'Published polls are listed here.')}</div>`,
    audit: () => `<div class="panel-heading"><div><h2>Activity log</h2><p>Recent staff actions across the guild website.</p></div></div><div class="stack">${data.entries.map(entry => `<div class="list-item"><div><p><strong>${e(entry.username)}</strong> · ${e(entry.message)}</p></div>${date(entry.created)}</div>`).join('') || empty('No activity yet', 'Staff changes will appear here.')}</div>`
  };
  return page('Staff panel', 'Manage the guild website and community.', `<div class="community-layout"><aside class="card sidebar" aria-label="Staff navigation"><h2>Staff tools</h2>${tabs.map(([key, label, glyph]) => `<a href="/panel${key === 'overview' ? '' : `/${key}`}"${key === section ? ' aria-current="page"' : ''}>${icon(glyph)} ${label}</a>`).join('')}</aside><section class="card discussion">${sections[section]()}</section></div>`, 'lock');
}

const tabsLabel = { team: 'Manage roles', moderate: 'Moderate forum', status: 'Publish status', polls: 'Manage polls', audit: 'View activity' };

export function messagePage(title, message, link = '/') {
  return page(e(title), e(message), button(link === '/panel' ? 'Staff panel' : 'Back to home', link, 'outline'), 'crest');
}
