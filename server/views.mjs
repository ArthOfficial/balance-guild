import { can, canAssign, categories, discord, nav, officers, progression, roles, rules, statuses } from './content.mjs';

const shapes = {
  crest: '<path d="m12 2 8.5 4.5-.9 8.3c-.3 2.5-3.3 5.4-7.6 7.2-4.3-1.8-7.3-4.7-7.6-7.2l-.9-8.3L12 2Z"/><path d="M12 6v11M8 9h8m-7.5 0-2 4h4l-2-4Zm7 0-2 4h4l-2-4ZM9.5 17h5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  swords: '<path d="m3 3 4 .5 12.5 12.5-3 3L4 7l-1-4Zm18 0-4 .5-4.2 4.2m-2.6 2.6L4.5 16l3 3 4.1-4.1M3 21l4-4m10 0 4 4m-6.5-5.5 4 4m-13 0 4-4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h3m3 0h2"/>',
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
const brand = () => `<a class="brand" href="/" aria-label="Balance Restored home"><span class="brand-mark">${icon('crest', 31)}</span><span><strong>Balance Restored</strong><small>ALLIANCE · WOW FOREVER</small></span></a>`;
const button = (label, href, kind = 'primary', glyph) => `<a class="button ${kind}" href="${e(href)}"${href.startsWith('https://') ? ' target="_blank" rel="noopener"' : href.startsWith('/signin-with-chatgpt') ? ' target="_top"' : ''}>${glyph ? icon(glyph, 18) : ''}${e(label)}</a>`;
const submit = (label, kind = 'primary') => `<button class="button ${kind}" type="submit">${e(label)}</button>`;
const hidden = (name, value) => `<input type="hidden" name="${e(name)}" value="${e(value)}">`;
const form = (action, fields, className = '') => `<form class="${className}" method="post" action="${action}">${fields}</form>`;
const date = (value) => `<time datetime="${new Date(value).toISOString()}">${new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'Australia/Brisbane' }).format(value)}</time>`;
const badge = (text, tone = 'violet') => `<span class="badge tone-${tone}">${e(text)}</span>`;
const textBox = (label, name, max, hint = '', value = '') => `<label class="field">${label}<input name="${name}" required maxlength="${max}" value="${e(value)}"${hint ? ` placeholder="${e(hint)}"` : ''}></label>`;
const longBox = (label, name, max, placeholder = '', value = '', required = true) => `<label class="field">${label}<textarea name="${name}" maxlength="${max}" rows="4" placeholder="${e(placeholder)}"${required ? ' required' : ''}>${e(value)}</textarea></label>`;
const select = (label, name, entries, selected) => `<label class="field">${label}<select name="${name}">${entries.map(([key, label]) => `<option value="${e(key)}"${key === selected ? ' selected' : ''}>${e(label)}</option>`).join('')}</select></label>`;
const empty = (title, description) => `<div class="empty"><h3>${e(title)}</h3><p>${e(description)}</p></div>`;
const page = (overline, title, description, body, glyph) => `<section class="page-head"><div class="wrap page-intro">${glyph ? `<span class="page-symbol icon-box">${icon(glyph, 25)}</span>` : ''}<p class="eyebrow">${overline}</p><h1>${title}</h1><p class="lede">${description}</p></div></section><div class="wrap page-body">${body}</div>`;

export function layout({ path, title, body, user, hosted, error, notice, auth = false }) {
  const active = path.startsWith('/forum/') ? '/forum' : path;
  const panelLabel = user && user.role !== 'member' ? 'Staff panel' : 'Staff login';
  return `<!doctype html><html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#100b19"><meta name="description" content="Balance Restored is an Alliance raiding guild in WoW Forever.">
  ${auth ? '<meta name="robots" content="noindex, nofollow">' : ''}
  <title>${e(title === 'Home' ? 'Balance Restored · Alliance raiding guild' : `${title} · Balance Restored`)}</title>
  <link rel="icon" href="/assets/crest.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css">
  ${path === '/' ? '<link rel="preload" href="/assets/fortress.jpg" as="image">' : ''}
  <script src="/assets/site.js" defer></script></head><body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top"><div class="wrap top-inner">${brand()}
  <button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Open navigation">${icon('menu')}</button>
  <nav class="nav" id="main-nav" aria-label="Main navigation">${nav.map(([url, label]) => `<a href="${url}"${url === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  <a class="staff-link" href="/panel"${path.startsWith('/panel') ? ' aria-current="page"' : ''}>${icon('lock', 16)}<span>${panelLabel}</span></a>
  </div></header>
  <main id="main" tabindex="-1">${error ? `<div class="wrap flash error" role="alert">${e(error)}</div>` : ''}${notice ? `<div class="wrap flash" role="status">${e(notice)}</div>` : ''}${body}</main>
  <footer class="footer"><div class="wrap footer-main">${brand()}<nav aria-label="Guild resources"><a href="/about">About</a><a href="/progress">Raid progress</a><a href="/standing">Standing</a><a href="/recruitment">Recruitment</a><a href="/members">Members</a></nav><a class="footer-discord" href="${discord}" target="_blank" rel="noopener">${icon('discord')} Discord</a></div>
  <div class="wrap footer-bottom"><span>Balance Restored · Alliance raiding guild</span>${user ? `<span class="account">${hosted ? '<a href="/account">Profile</a><a href="/signout-with-chatgpt?return_to=/" target="_top">Sign out</a>' : e(user.username) + form('/logout', submit('Sign out', 'text'))}</span>` : ''}</div></footer>
  </body></html>`;
}

function statusLabel(state) {
  const { label, tone } = statuses[state] ?? statuses.unknown;
  return `<span class="service-label tone-${tone}"><span class="status-dot" aria-hidden="true"></span>${label}</span>`;
}

export function home(status) {
  const quickLinks = [
    ['pulse', 'Server status', 'Check service updates and raid progress before you log in.', '/status', 'View status'],
    ['rules', 'Guild rules', 'Read our expectations for raid nights, Standing, and loot.', '/rules', 'Read the rules'],
    ['forum', 'Community forum', 'Talk strategy, share ideas, or introduce yourself to the guild.', '/forum', 'Browse the forum']
  ];
  return `<section class="hero"><div class="wrap hero-inner">
    <div class="hero-content"><p class="eyebrow hero-kicker"><span></span> ALLIANCE RAIDING GUILD <b>·</b> WOW FOREVER</p>
    <h1>Balance<br><em>Restored.</em></h1>
    <p>Balance in everything. Relaxed but prepared,<br class="desktop-break"> friendly but honest.</p>
    <div class="actions">${button('Join our Discord', discord, 'primary', 'discord')}${button('Apply to the guild', '/apply', 'outline')}</div></div>
  </div></section>
  <div class="wrap hub">
    <section class="raid-strip" aria-label="Guild at a glance">
      <div><span class="icon-box">${icon('calendar', 22)}</span><div><small>RAID NIGHT</small><strong>Thursday, 7–10 PM</strong><span>Brisbane time</span></div></div>
      <div><span class="icon-box">${icon('swords', 22)}</span><div><small>RAID TEAM</small><strong>One guild, one team</strong><span>10 · 20 · 40-player raids</span></div></div>
      <div><span class="icon-box">${icon('pulse', 22)}</span><div><small>GUILD STATUS</small><strong>${statusLabel(status?.state)}</strong><a href="/status">View service updates</a></div></div>
    </section>
    <section class="community" aria-labelledby="community-title">
      <div class="section-head"><h2 id="community-title">The guild hall</h2><p>Everything you need between raid nights.</p></div>
      <div class="card-grid">${quickLinks.map(([glyph, title, description, url, label]) => `<article class="card guild-card"><span class="icon-box">${icon(glyph, 23)}</span><h3>${title}</h3><p>${description}</p><a href="${url}">${label}</a></article>`).join('')}</div>
    </section>
    <section class="guild-band"><div><p class="eyebrow">THE ROSTER</p><h2>Better as one team.</h2><p>We’re building a roster that can tackle every raid size together, from four groups of 10 to a full 40-player raid.</p></div>${button('Meet the staff', '/staff', 'outline', 'users')}</section>
  </div>`;
}

const progressList = () => `<div class="stack">${progression.map(([name, size]) => `<article class="list-item"><span class="icon-box">${icon('swords')}</span><div><h3>${name}</h3><p>${size} raid</p></div>${badge('Progress pending', 'neutral')}</article>`).join('')}</div>`;

export function publicView(path, status) {
  if (path === '/status') return page('GUILD SERVICES', 'Server status', 'Service updates and the latest published raid information.', `<section class="card status-card"><div class="status-top"><span class="icon-box">${icon('pulse', 24)}</span><div><h2>Guild services</h2><p>${e(status?.note || 'No service update has been published yet.')}</p></div>${statusLabel(status?.state)}</div>${status ? `<p class="muted status-date">Updated ${date(status.updated)}</p>` : ''}</section><h2 class="stack-title">Raid progress</h2>${progressList()}`, 'pulse');
  if (path === '/rules') return page('GUILD HANDBOOK', 'Guild rules', 'The expectations we share in raids, on Discord, and in the forum.', `<div class="card rule-list">${rules.map(({title, detail}, index) => `<details${index === 0 ? ' open' : ''}><summary>${title}<span aria-hidden="true"></span></summary><p>${detail}</p></details>`).join('')}</div><div class="actions spaced">${button('How Standing works', '/standing', 'outline')}${button('Meet the staff', '/staff', 'outline')}</div>`, 'rules');
  if (path === '/staff') return page('THE GUILD TEAM', 'Meet the staff', 'The raid lead and Keepers who organize raids and support the roster.', `<div class="card-grid">${officers.map(person => `<article class="card person"><span class="avatar tone-${person.tone}" aria-hidden="true">${person.initials}</span>${badge(person.role, person.tone)}<h3>${person.name}</h3><p>${person.description}</p></article>`).join('')}</div><div class="guild-band"><div><h2>Get in touch</h2><p>Reach the team in the guild Discord.</p></div>${button('Join our Discord', discord, 'outline', 'discord')}</div>`, 'users');
  if (path === '/progress') return page('RAIDING', 'Raid progress', 'The existing raid plan lists Thursday, 10 December as the first raid.', progressList(), 'swords');
  if (path === '/about') return page('THE GUILD', 'About Balance Restored', 'An Alliance raiding guild in WoW Forever.', `<article class="card article"><h2>One team across every raid size</h2><p>Our plan is to start with four 10-player groups running side by side, combine into two 20-player groups, and grow into a full 40-player roster. Every group shares the same Standing system.</p><h2>Thursday raids</h2><p>We raid 7–10 PM Brisbane time, with a hard stop. Ripveil builds the groups and leads the 40. Group Leaders make calls and assignments for their own teams.</p><div class="actions">${button('Guild rules', '/rules', 'outline')}${button('Recruitment', '/recruitment', 'outline')}</div></article>`);
  if (path === '/standing') return page('GUILD HANDBOOK', 'Standing & loot', 'One points system for every raid group and size.', standing(), 'rules');
  if (path === '/members') return page('GUILD MEMBERS', 'Members', 'Guild Standing and loot information is available to guild members.', `<article class="card article"><h2>Standing and loot</h2><p>Check #standing-and-loot in Discord for guild announcements and scoreboard updates.</p>${button('Join our Discord', discord, 'outline', 'discord')}</article>`, 'lock');
  if (path === '/recruitment') return page('JOIN THE GUILD', 'Recruitment', 'We’re building one Alliance raid team and recruiting for class and role balance.', `<article class="card article"><h2>Who we’re looking for</h2><p>Prepared players who can reliably make Thursday, 7–10 PM Brisbane time. Hybrids are welcome. We’re also looking for group leads who can make clear calls and know the fights.</p><h2>Your trial</h2><p>New recruits spend two weeks as an Aspirant, with a buddy and feedback from the Keepers.</p>${button('How to apply', '/apply')}</article>`, 'users');
  if (path === '/apply') return page('JOIN THE GUILD', 'Apply to the guild', 'Post your application in #apply on the guild Discord.', `<article class="card article"><h2>What to include</h2><ul><li>Main character name, class, and spec</li><li>Any alt or off-spec roles you can cover</li><li>Your availability on Thursdays, 7–10 PM Brisbane time</li><li>Relevant raid experience and why you want to join</li></ul>${button('Join our Discord', discord, 'primary', 'discord')}</article>`, 'users');
}

function standing() {
  return `<article class="card article"><h2>How points work</h2><p>The weekly maximum is 100. Attendance is worth up to 25 points, performance 35, preparation 25, help 10, and Keeper awards 5. Standing is capped at 500 and decays 10% every Wednesday.</p><div class="table-scroll"><table><thead><tr><th>Loot category</th><th>Cost</th></tr></thead><tbody><tr><td>Major best-in-slot item</td><td>30% of Standing</td></tr><tr><td>Solid upgrade</td><td>15%</td></tr><tr><td>Minor upgrade</td><td>5%</td></tr><tr><td>Off-spec</td><td>Free after main-spec needs</td></tr></tbody></table></div><h2>Member scoreboard</h2><p>See the members page for guild Standing updates.</p>${button('Members', '/members', 'outline', 'lock')}</article>`;
}

export function signIn(signup, next) {
  const act = signup ? 'Create account' : 'Sign in';
  return page('BALANCE RESTORED', act, signup ? 'Create a guild website account to post in the forum and vote.' : 'Access community discussions, polls, and staff tools for your role.', `<section class="card auth-card">${form(signup ? '/register' : '/login', `${hidden('next', next)}<label class="field">Username<input name="username" autocomplete="username" required minlength="3" maxlength="28"></label><label class="field">Password<input type="password" name="password" required minlength="12" maxlength="128" autocomplete="${signup ? 'new-password' : 'current-password'}"></label>${signup ? '<p class="muted">Use at least 12 characters.</p>' : ''}${submit(act)}`, 'form-stack')}<p class="auth-alt">${signup ? 'Already have an account?' : 'New to the guild website?'} <a href="/${signup ? 'login' : 'register'}?next=${encodeURIComponent(next)}">${signup ? 'Sign in' : 'Create an account'}</a></p></section>`, 'lock');
}

export function forum(user, topics, category, hosted) {
  return page('COMMUNITY', 'Guild forum', 'Talk raids, share ideas, and get to know the guild.', `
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
  return page('GUILD FORUM', 'New topic', 'Choose a category and invite the guild into the conversation.', `<section class="card article">${form('/forum/new', `${select('Category', 'category', categories.map(({id, title}) => [id, title]))}${textBox('Title', 'title', 100)}${longBox('Message', 'body', 5000)}<div class="actions">${submit('Post topic')}${button('Cancel', '/forum', 'outline')}</div>`, 'form-stack')}</section>`, 'forum');
}

export function accountPage(user) {
  return page('YOUR ACCOUNT', 'Guild profile', 'Choose the name members will see on your forum posts.', `<section class="card auth-card"><p class="muted">Current display name: ${e(user.username)}</p>${form('/account', textBox('Display name', 'display-name', 28, 'Your guild or character name', user.username.startsWith('Guild member · ') ? '' : user.username) + submit('Save profile'), 'form-stack spaced')}</section>`, 'users');
}

export function topicView(topic, replies, user, hosted) {
  const path = `/forum/${topic.id}`;
  const posts = [topic, ...replies].map((post, index) => `<article class="card post"><div class="post-by"><strong>${e(post.username)}</strong> ${date(post.created)}</div><p>${e(post.body)}</p>${index && user && can(user.role, 'moderate') ? form('/panel/moderate', hidden('id', topic.id) + hidden('reply', post.id) + hidden('mode', 'remove-reply') + submit('Remove reply', 'text')) : ''}</article>`).join('');
  return page(categories.find(item => item.id === topic.category).title, e(topic.title), topic.state === 'locked' ? 'This discussion is locked.' : '', `<a class="back-link" href="/forum">Back to forum</a><div class="stack">${posts}</div>${topic.state === 'open' ? `<section class="card article spaced"><h2>Reply</h2>${user ? form(path, longBox('Your message', 'body', 3000) + submit('Post reply'), 'form-stack') : button('Sign in to reply', authLink(path, hosted), 'outline', 'lock')}</section>` : ''}`, 'forum');
}

export function vote(polls, user, hosted) {
  return page('GUILD POLLS', 'Vote', 'Have a say in guild decisions and see the results of past polls.', `<div class="stack">${polls.map(poll => {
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
  return page('STAFF WORKSPACE', 'Staff panel', 'Manage the guild website and community.', `<div class="community-layout"><aside class="card sidebar" aria-label="Staff navigation"><h2>Staff tools</h2>${tabs.map(([key, label, glyph]) => `<a href="/panel${key === 'overview' ? '' : `/${key}`}"${key === section ? ' aria-current="page"' : ''}>${icon(glyph)} ${label}</a>`).join('')}</aside><section class="card discussion">${sections[section]()}</section></div>`, 'lock');
}

const tabsLabel = { team: 'Manage roles', moderate: 'Moderate forum', status: 'Publish status', polls: 'Manage polls', audit: 'View activity' };

export function messagePage(title, message, link = '/') {
  return page('BALANCE RESTORED', e(title), e(message), button(link === '/panel' ? 'Staff panel' : 'Back to home', link, 'outline'), 'crest');
}
