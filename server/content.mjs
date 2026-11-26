export const serverAddress = 'balancedguild.com';
export const discord = 'https://discord.balancedguild.com/';

export const nav = [['/', 'Home'], ['/status', 'Status'], ['/rules', 'Rules'], ['/staff', 'Staff'], ['/forum', 'Forum'], ['/vote', 'Vote']];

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
  { name: 'Duels', description: 'Practice kits and sharpen your mechanics in one-on-one fights.', sprite: 'duels', tone: 'violet' },
  { name: 'Manhunt', description: 'Track down the runner or outplay the hunters and escape.', sprite: 'manhunt', tone: 'blue' },
  { name: 'FFA', description: 'Jump into free-for-all combat and practice against multiple players.', sprite: 'ffa', tone: 'green' },
  { name: 'Crystal PvP', description: 'Work on crystal placement, positioning, and timing under pressure.', sprite: 'crystal', tone: 'violet' }
];

export const staffTeams = [
  { name: 'Leadership', roles: ['Owner', 'Admin', 'Manager'], description: 'Oversees server operations, staff roles, and community decisions.', icon: 'crest' },
  { name: 'Moderation', roles: ['Community Lead', 'Senior Moderator', 'Moderator', 'Helper'], description: 'Supports players and handles community issues and reports.', icon: 'users' },
  { name: 'Development', roles: ['Developer'], description: 'Maintains the server and improves the practice experience.', icon: 'pulse' }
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
  { title: 'Play fair', detail: 'Keep matches competitive. Cheats, combat macros, autoclickers, and clients that give an unfair advantage are prohibited.' },
  { title: 'Follow the mode rules', detail: 'Respect each mode’s team and kit rules. In solo modes, fight independently.' },
  { title: 'Respect other players', detail: 'Keep chat free of harassment, threats, slurs, and spam. Give players room to learn.' },
  { title: 'Report bugs and exploits', detail: 'Tell staff about match bugs, duplicated items, or suspicious behavior. Include the mode and any useful screenshots or clips.' },
  { title: 'Protect player privacy', detail: 'Keep personal information and private messages out of public channels.' },
  { title: 'Use staff channels for appeals', detail: 'Contact the staff team in Discord if you want to report an incident or appeal a moderation decision.' }
];
