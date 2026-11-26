export const discord = 'https://discord.gg/stFV8tekY8';

export const nav = [['/', 'Home'], ['/status', 'Status'], ['/rules', 'Rules'], ['/staff', 'Staff'], ['/forum', 'Forum'], ['/vote', 'Vote']];

export const roles = {
  owner: { label: 'Owner', rank: 90, grants: ['team', 'audit'] },
  admin: { label: 'Admin', rank: 80, grants: ['team', 'audit'] },
  manager: { label: 'Manager', rank: 70, grants: ['team', 'moderate', 'status', 'polls'] },
  developer: { label: 'Developer', rank: 60, grants: ['status'] },
  keeper: { label: 'Keeper', rank: 50, grants: ['moderate', 'polls'] },
  'senior-moderator': { label: 'Senior Moderator', rank: 40, grants: ['moderate', 'polls'] },
  moderator: { label: 'Moderator', rank: 30, grants: ['moderate'] },
  helper: { label: 'Helper', rank: 20, grants: [] },
  member: { label: 'Member', rank: 0, grants: [] }
};

export const capabilities = ['team', 'audit', 'moderate', 'status', 'polls'];
export const can = (role, grant) => ['owner', 'admin'].includes(role) || (roles[role]?.grants.includes(grant) ?? false);
export const canAssign = (actor, target, next) => can(actor, 'team') &&
  [target, next].every(role => roles[role] && roles[role].rank < roles[actor].rank);

export const officers = [
  { name: 'Ripveil', role: 'Raid Lead', initials: 'RI', description: 'Builds raid groups and leads the 40-player team.', tone: 'violet' },
  { name: 'Onyx Reign', role: 'Keeper', initials: 'OR', description: 'Oversees recruitment and approves new guild members.', tone: 'blue' },
  { name: 'Flashbeard Stronghammer', role: 'Keeper', initials: 'FS', description: 'Helps trial members find their feet in the guild.', tone: 'gold' }
];

export const categories = [
  { id: 'general', title: 'General discussion', description: 'Guild chat, introductions and questions.', icon: 'forum' },
  { id: 'raids', title: 'Raid discussion', description: 'Group planning, strategies and raid preparation.', icon: 'swords' },
  { id: 'feedback', title: 'Suggestions', description: 'Ideas for the guild, forum and website.', icon: 'spark' }
];

export const statuses = {
  unknown: { label: 'Not reported', tone: 'neutral' },
  operational: { label: 'Operational', tone: 'green' },
  degraded: { label: 'Degraded', tone: 'gold' },
  maintenance: { label: 'Maintenance', tone: 'violet' },
  outage: { label: 'Outage', tone: 'red' }
};

export const rules = [
  { title: 'Keep the guild welcoming', detail: 'Show respect, keep disagreements out of public channels, and give people room to learn. After a disagreement, take 24 hours to cool down before speaking privately with a Keeper.' },
  { title: 'Show up prepared', detail: 'Arrive ready with the gear, enchants and consumables your role needs. Raid night is Thursday from 7 to 10 PM Brisbane time, with a hard stop.' },
  { title: 'Play the fight', detail: 'Follow assignments and handle mechanics. Help your group improve and own mistakes so the team can move on to the next pull.' },
  { title: 'Respect guild-wide Standing', detail: 'All groups follow the same points and loot rules. Attendance, performance, preparation and help earn Standing. Benched players receive full attendance credit.' },
  { title: 'Keep loot decisions transparent', detail: 'Points, costs and overrides are logged with a reason. Helping or passing on loot can earn points. It carries no obligation for someone to return the favor.' },
  { title: 'Give new raiders a fair trial', detail: 'Aspirants spend two weeks on trial with a guild buddy. Keepers provide feedback and make a clear decision at the end.' }
];

export const progression = [
  ['Barrow Deeps', '10-player'], ['Hyjal Summit', '20-player'], ['Onyxia’s Lair', '40-player']
];
