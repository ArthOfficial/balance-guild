export const serverAddress = 'balancedguild.com';
export const discord = 'https://discord.balancedguild.com/';
export const store = 'https://store.balancedguild.com/';
export const youtube = 'https://youtube.com/@balancedguild';

export const nav = [
  ['/', 'Home'],
  ['/modes', 'Gamemodes'],
  ['/status', 'Status'],
  ['/rules', 'Rules'],
  ['/staff', 'Staff'],
  ['/about', 'About'],
  ['/forum', 'Forum'],
  ['/vote', 'Vote'],
  [store, 'Store']
];

export const roles = {
  owner: { label: 'Owner', rank: 90, grants: ['team', 'audit'] },
  admin: { label: 'Admin', rank: 80, grants: ['team', 'audit'] },
  manager: { label: 'Manager', rank: 70, grants: ['team', 'moderate', 'status', 'polls'] },
  developer: { label: 'Developer', rank: 60, grants: ['status'] },
  keeper: { label: 'Community Lead', rank: 50, grants: ['moderate', 'polls'] },
  'senior-moderator': { label: 'Senior Moderator', rank: 40, grants: ['moderate', 'polls'] },
  moderator: { label: 'Moderator', rank: 30, grants: ['moderate'] },
  helper: { label: 'Helper', rank: 20, grants: [] },
  member: { label: 'Member', rank: 0, grants: [] }
};

export const capabilities = ['team', 'audit', 'moderate', 'status', 'polls'];
export const can = (role, grant) => ['owner', 'admin'].includes(role) || (roles[role]?.grants.includes(grant) ?? false);
export const canAssign = (actor, target, next) => can(actor, 'team') &&
  [target, next].every(role => roles[role] && roles[role].rank < roles[actor].rank);

export const gameModes = [
  {
    name: 'New & Classic Duels',
    command: '/duel <player> · /queue',
    description: '1v1, 2v2, and party duels with Crystal, NethPot, Axe & Shield, UHC, Sword, Boxing, Sumo, and New 4.0 Kits.',
    sprite: 'duels',
    tone: 'blue'
  },
  {
    name: 'Custom Arcade',
    command: '/arcade',
    description: 'Murder Mystery, Among Us, Mace Roulette (1.21+ Wind Charges), Pillars Of Fortune, plus rotating seasonal party games.',
    sprite: 'manhunt',
    tone: 'gold'
  },
  {
    name: 'Guild & Guild Wars',
    command: '/guild create · /guild war',
    description: 'Start a guild with your squad, pick custom tags and roles, level up together, and battle rival teams in GvG.',
    sprite: 'crystal',
    tone: 'violet'
  },
  {
    name: 'FFA & RTP',
    command: '/ffa · /rtp',
    description: 'Instant FFA warm-up arenas with killstreaks or /rtp random teleport into open-world terrain for dynamic fights.',
    sprite: 'ffa',
    tone: 'green'
  },
  {
    name: 'Crystal PvP',
    command: '/duel · /ffa',
    description: 'Crystal Duels, Crystal Flat, and Diamond Crystal tuned for zero-delay totems, end crystals, and spears.',
    sprite: 'crystal',
    tone: 'violet'
  }
];

export const staffLeaders = [
  { name: 'soapsmh', ign: 'soapsmh', role: 'Owner & Management', bio: 'Founder & owner. Manages the server and community.', linkLabel: 'GitHub', linkUrl: 'https://github.com/Soapdev' },
  { name: 'Dhronee', ign: 'Dhronee', role: 'Owner & Management', bio: 'Owner & server dev. Builds custom modes and plugins.', linkLabel: 'YouTube', linkUrl: 'https://www.youtube.com/@Dhronex' }
];

export const staffTeams = [
  { name: 'Leadership', roles: ['Owner', 'Admin', 'Manager'], description: 'Oversees server operations, staff roles, and community decisions.', icon: 'crest' },
  { name: 'Moderation', roles: ['Community Lead', 'Senior Moderator', 'Moderator', 'Helper'], description: 'Supports players and handles community issues and reports.', icon: 'users' },
  { name: 'Development', roles: ['Developer'], description: 'Maintains the server and builds custom Balanced 4.0 modes and plugins.', icon: 'pulse' }
];

export const aboutPillars = [
  { title: 'No P2W', detail: 'Store sells cosmetics only. Everyone fights on the same gear.' },
  { title: 'Performance', detail: 'We aim for 19.9+ TPS. If something causes lag, we fix it.' },
  { title: 'Arenas', detail: 'Maps are built by PvP players so fights feel clean and readable.' },
  { title: 'Appeals', detail: 'Real humans check ban appeals with evidence on Discord.' }
];

export const categories = [
  { id: 'general', title: 'General discussion', description: 'Guild chat, introductions and questions.', icon: 'forum' },
  { id: 'pvp', title: 'PvP discussion', description: 'Share kits, ask about mechanics, and talk game modes.', icon: 'swords' },
  { id: 'feedback', title: 'Suggestions', description: 'Ideas for the server and community.', icon: 'spark' }
];

export const statuses = {
  unknown: { label: 'Not reported', tone: 'neutral' },
  operational: { label: 'Operational', tone: 'green' },
  degraded: { label: 'Degraded', tone: 'gold' },
  maintenance: { label: 'Maintenance', tone: 'violet' },
  outage: { label: 'Outage', tone: 'red' }
};

export const rules = [
  { title: '01 · Respect everyone.', detail: 'No harassment, hate speech, doxxing, or targeted slurs.' },
  { title: '02 · No cheating or exploits.', detail: 'Clients and macros (ghost or not) are disallowed. Report bugs privately.' },
  { title: '03 · Keep Duels & Guild Wars fair.', detail: 'No stat boosting, win-trading, or alt-account farming.' },
  { title: '04 · No pay-to-win.', detail: 'Store sells cosmetics/QoL only. Gameplay power stays level.' },
  { title: '05 · Keep chat clean.', detail: 'Light trash talk is fine; spam, NSFW, and scamming are not.' },
  { title: '06 · No IRL trading.', detail: "Don't buy or sell accounts, kits, or items for real money." },
  { title: '07 · Staff decisions are final.', detail: 'Appeal respectfully with evidence on Discord.' }
];
