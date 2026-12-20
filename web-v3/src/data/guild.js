import postLaunchedImg from "../assets/announcements/4-0-launched.jpg";
import postPreviewImg from "../assets/announcements/4-0-preview.jpg";
import postLaunchingImg from "../assets/announcements/server-launching.jpg";

export const SERVER_ADDRESS = "balancedguild.com";
export const SERVER_PORT = 25565;
export const SERVER_SINCE = 2022;
export const SERVER_RELEASE = "Balanced 4.0";
export const DISCORD_URL = "https://discord.balancedguild.com/";
export const STORE_URL = "https://store.balancedguild.com/";
export const YOUTUBE_URL = "https://youtube.com/@balancedguild";
export const TRAILER_URL = "https://youtu.be/Nj3ar4R_mPY";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/gamemodes", label: "Gamemodes" },
  { href: "/status", label: "Status" },
  { href: "/rules", label: "Rules" },
];

export const MORE_NAV_LINKS = [
  {
    href: "/staff",
    label: "Staff",
    desc: "Owners, devs & management",
  },
  {
    href: "/about",
    label: "About",
    desc: "Since 2022 & what we stick to",
  },
  {
    href: "/forum",
    label: "Forum",
    desc: "Guild discussions & PvP feedback",
    hardNav: true,
  },
  {
    href: "/vote",
    label: "Vote",
    desc: "Community polls & /vote keys",
    hardNav: true,
  },
  {
    href: YOUTUBE_URL,
    label: "YouTube",
    desc: "4.0 trailers & highlights",
    external: true,
  },
];

export const ANNOUNCEMENT_POSTS = [
  {
    id: "balancedguild-4-0-launched",
    image: postLaunchedImg,
    category: "Live Now",
    tone: "green",
    date: "Nov 18, 2026",
    author: "Arctic · Balanced Guild Team",
    title: "BalancedGuild 4.0 Has Launched",
    excerpt:
      "Full server-wide 4.0 revamp is live with Season #1 Ranked resets, weekly Spawn Hall of Fame titles, /guild creation, and /vote rewards.",
    highlights: [
      "ELO and FFA stats reset for Season #1 of Balanced Ranked",
      "Weekly Spawn Hall of Fame: Top 3 Ratings, Top Guild, Duels, FFA, Streak & Event Champions",
      "Create guilds via /guild and claim cosmetics & vote crate keys via /vote",
      "Version: Java 1.21.11–26.3 (1.21.9+ recommended)",
    ],
  },
  {
    id: "balancedguild-4-0-launch-schedule",
    image: postLaunchingImg,
    category: "4.0 Launch",
    tone: "blue",
    date: "Nov 18, 2026",
    author: "Arctic · Balanced Guild Team",
    title: "Server Launching 6 PM IST — 3 Years of BalancedGuild",
    excerpt:
      "Thank you for 3+ years of support. Version 4.0 delivers new & classic Duels, custom Arcade modes, Guild Wars, and zero-lag Crystal & Spear PvP.",
    highlights: [
      "New & classic Duels alongside Murder Mystery, Among Us, Mace Roulette & Pillars of Fortune",
      "New Ranked ELO, Divisions, Guilds & Guild Wars systems",
      "Optimized zero-lag Crystal, Totem, Spear & Elytra combat",
      "Launch Time: Nov 18, 2026 at 6:00 PM IST · Version 1.21.2+ supported",
    ],
  },
  {
    id: "balancedguild-4-0-official-release",
    image: postPreviewImg,
    category: "4.0 Overview",
    tone: "gold",
    date: "Nov 18, 2026",
    author: "Arctic · Balanced Guild Team",
    title: "BalancedGuild 4.0 — Official Release & Preview",
    excerpt:
      "Major overhaul across Crystal Duels, Crystal RTP, Arcade modes, custom maps, automated events, state-of-the-art anticheat, and the 4.0 video preview.",
    highlights: [
      "FFA, Duels, Custom Duels, Crystal FFA, Crystal Flat, Diamond Crystal & Crystal RTP biomes",
      "Capture The Flag, Battle Box, TNT Tag, Pearl Fight, Stick Fight & SkyBattle",
      "King of the Hill, Juggernaut, Brackets, Coins, Guild Tags & Automated Events",
      "Watch the 4.0 update preview on YouTube",
    ],
    videoUrl: TRAILER_URL,
  },
];

export const DUEL_KITS = [
  "Crystal",
  "NethPot",
  "Axe & Shield",
  "UHC",
  "Sword",
  "Boxing",
  "Sumo",
  "New 4.0 Kits",
];

export const ARCADE_MINIGAMES = [
  {
    id: "murder-mystery",
    name: "Murder Mystery",
    tag: "Social Deduction",
    tone: "gold",
    description:
      "Innocents collect gold, the Detective hunts the killer, and the Murderer tries to wipe the lobby.",
  },
  {
    id: "among-us",
    name: "Among Us",
    tag: "Party Sabotage",
    tone: "blue",
    description:
      "Finish tasks around the map, call meetings, and catch the Impostors before they sabotage the crew.",
  },
  {
    id: "mace-roulette",
    name: "Mace Roulette",
    tag: "1.21+ Combat",
    tone: "violet",
    description:
      "High-stakes vertical fights built around Mace slams, Wind Charges, and sudden roulette twists.",
  },
  {
    id: "pillars-of-fortune",
    name: "Pillars Of Fortune",
    tag: "Sky Chaos",
    tone: "green",
    description:
      "Spawn on sky pillars with random items every few seconds. Craft fast and knock everyone else off.",
  },
];

export const GAME_MODES = [
  {
    id: "duels",
    name: "New & Classic Duels",
    shortLabel: "Duels",
    category: "1v1 · 2v2 · Party Duels",
    tone: "blue",
    commands: ["/duel <player>", "/queue"],
    description:
      "1v1, 2v2, and party duels with classic kits and new 4.0 arenas. Built around clean hit-reg, steady knockback, and Season 01 Ranked ELO.",
    perks: [
      "Crystal, NethPot, Axe & Shield, UHC, Sword, Boxing & Sumo",
      "New 4.0 Kits with Spectator & Party Support",
      "Season 01 Ranked ELO, Divisions & Instant Rematches",
    ],
  },
  {
    id: "manhunt",
    name: "Custom Arcade",
    shortLabel: "Custom Arcade",
    category: "4.0 Minigames & Parties",
    tone: "gold",
    commands: ["/arcade"],
    description:
      "Custom party minigames made for quick rounds with friends — Murder Mystery, Among Us, Mace Roulette, Pillars Of Fortune, plus rotating weekend modes.",
    perks: [
      "Murder Mystery & Among Us party lobbies",
      "Mace Roulette (1.21+ Wind Charges) & Pillars Of Fortune",
      "Automated In-Game Events & Seasonal Party Games",
    ],
  },
  {
    id: "guilds",
    name: "Guild & Guild Wars",
    shortLabel: "Guild Wars",
    category: "Squads · Tags · GvG",
    tone: "violet",
    commands: ["/guild create", "/guild war"],
    description:
      "Start a guild with your squad, pick a custom tag, level up together across modes, and challenge rival teams in competitive Guild Wars (GvG).",
    perks: [
      "Custom guild tags, member roles & private guild chat",
      "Shared guild leveling from playing modes together",
      "Competitive Guild Wars (GvG) & Spawn Hall of Fame",
    ],
  },
  {
    id: "ffa",
    name: "FFA & RTP",
    shortLabel: "FFA & RTP",
    category: "Drop-In & Open Terrain",
    tone: "green",
    commands: ["/ffa", "/rtp"],
    description:
      "Hop into instant FFA warm-up arenas with zero queues, or use /rtp to warp across Badlands, Snow, Desert, Plains, and Mushroom open terrain.",
    perks: [
      "Instant FFA warm-up arenas & killstreak tracking",
      "Random Teleport (/rtp) for open-world dynamic PvP",
      "Crystal FFA & multi-biome open arenas",
    ],
  },
  {
    id: "crystal",
    name: "Crystal PvP",
    shortLabel: "Crystal PvP",
    category: "Zero-Delay Meta",
    tone: "violet",
    commands: ["/duel", "/ffa"],
    description:
      "Crystal Duels, Crystal Flat, and Diamond Crystal tuned for zero-delay totems, end crystals, spears, and elytra combat.",
    perks: [
      "Zero-Delay Totems, End Crystals & Spears",
      "Crystal Flat, Diamond Crystal & Badlands/Desert maps",
      "Tuned hit-registration & steady knockback",
    ],
  },
];

export const STORE_INFO = {
  url: STORE_URL,
  badge: "Zero Pay-to-Win",
  title: "Cosmetics Store",
  subtitle:
    "Support BalancedGuild 4.0 without unbalancing a single duel. Every item in our store is strictly cosmetic or quality-of-life — everyone fights on the exact same gear.",
  guarantees: [
    {
      label: "Store Policy",
      value: "Cosmetics & QoL only, no P2W",
      detail:
        "No paid kits, stat boosts, or combat advantages. Skill decides every match.",
    },
    {
      label: "PvP Engine",
      value: "19.9+ TPS & clean hit-reg",
      detail:
        "Consistent knockback and instant totem/crystal registration under peak load.",
    },
    {
      label: "Anticheat",
      value: "Active AC & human appeals",
      detail:
        "Automated enforcement backed by real staff reviewing evidence on Discord.",
    },
    {
      label: "Arenas",
      value: "Open maps, zero clutter",
      detail:
        "Built by PvP players for clean visibility and readable competitive fights.",
    },
  ],
};

export const SERVER_RULES = [
  {
    num: "01",
    title: "Respect everyone.",
    detail: "No harassment, hate speech, doxxing, or targeted slurs.",
  },
  {
    num: "02",
    title: "No cheating or exploits.",
    detail:
      "Clients and macros (ghost or not) are disallowed. Report bugs privately.",
  },
  {
    num: "03",
    title: "Keep Duels & Guild Wars fair.",
    detail: "No stat boosting, win-trading, or alt-account farming.",
  },
  {
    num: "04",
    title: "No pay-to-win.",
    detail: "Store sells cosmetics/QoL only. Gameplay power stays level.",
  },
  {
    num: "05",
    title: "Keep chat clean.",
    detail:
      "Light trash talk is fine; spam, NSFW, and scamming are not.",
  },
  {
    num: "06",
    title: "No IRL trading.",
    detail:
      "Don't buy or sell accounts, kits, or items for real money.",
  },
  {
    num: "07",
    title: "Staff decisions are final.",
    detail: "Appeal respectfully with evidence on Discord.",
  },
];

export const STAFF_MEMBERS = [
  {
    initials: "SO",
    name: "soapsmh",
    ign: "soapsmh",
    role: "Owner & Management",
    tags: ["Owner", "Management"],
    bio: "Founder & owner. Manages the server and community.",
    linkLabel: "GitHub",
    linkUrl: "https://github.com/Soapdev",
  },
  {
    initials: "DH",
    name: "Dhronee",
    ign: "Dhronee",
    role: "Owner & Management",
    tags: ["Owner", "Management"],
    bio: "Owner & server dev. Builds custom modes and plugins.",
    linkLabel: "YouTube",
    linkUrl: "https://www.youtube.com/@Dhronex",
  },
];

export const STAFF_TEAMS = [
  {
    name: "Leadership",
    roles: ["Owner", "Admin", "Manager"],
    description:
      "Oversees server operations, staff roles, and community decisions.",
  },
  {
    name: "Moderation",
    roles: ["Community Lead", "Senior Moderator", "Moderator", "Helper"],
    description:
      "Supports players, handles reports, and reviews Discord ban appeals.",
  },
  {
    name: "Development",
    roles: ["Developer"],
    description:
      "Maintains 19.9+ TPS infrastructure and builds custom Balanced 4.0 modes.",
  },
];

export const ABOUT_INFO = {
  since: "Since 2022",
  summary:
    "BalancedGuild is a Minecraft PvP & Arcade server built around fair fights and smooth performance. Our arenas are kept clean for visibility, and kits are tuned from actual matches instead of guesswork. With Balanced 4.0, we added new Duels, Custom Arcade, Guild Wars, and FFA & RTP while keeping zero pay-to-win.",
  facts: [
    { label: "Server IP", value: SERVER_ADDRESS },
    { label: "Minecraft", value: "1.21+ Java" },
    { label: "Release", value: SERVER_RELEASE },
    { label: "Since", value: String(SERVER_SINCE) },
  ],
};

export const PRACTICE_STANDARDS = [
  {
    title: "Zero-Delay Combat Registration",
    detail:
      "Optimized server instances targeting 19.9+ TPS for instant totems, crystal placement, spears, elytra, consumables, and smooth potion sync during peak fights.",
  },
  {
    title: "Fair Practice & Zero Pay-to-Win",
    detail:
      "Store sells cosmetics only — everyone fights on the same gear. Balanced practice kits paired with Season 01 Ranked ELO, Divisions, and active anticheat.",
  },
  {
    title: "Guilds, Arcade & Human Appeals",
    detail:
      "Form squads with /guild create, compete in Guild Wars (/guild war) and Custom Arcade, claim /vote keys, and get fair human-reviewed Discord appeals.",
  },
];

export const JOIN_STEPS = [
  {
    step: "1",
    title: "Copy the server IP",
    detail: "Copy balancedguild.com from the connection bar above.",
  },
  {
    step: "2",
    title: "Launch Java 1.21+",
    detail:
      "Open Minecraft Java Edition (1.21.9–1.21.11+ recommended) and click Multiplayer.",
  },
  {
    step: "3",
    title: "Add Balance Guild",
    detail: "Select Add Server, paste balancedguild.com, and save.",
  },
  {
    step: "4",
    title: "Pick a mode & command",
    detail:
      "Join the 4.0 lobby and run /duel, /arcade, /guild create, /ffa, or /rtp.",
  },
];

export const FOOTER_LINKS = [
  { href: "/gamemodes", label: "Gamemodes" },
  { href: "/status", label: "Server status" },
  { href: "/rules", label: "Rules" },
  { href: "/staff", label: "Staff" },
  { href: "/about", label: "About" },
  { href: "/forum", label: "Forum", hardNav: true },
  { href: "/vote", label: "Vote", hardNav: true },
];
