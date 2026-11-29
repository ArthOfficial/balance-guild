import postLaunchedImg from "../assets/announcements/4-0-launched.jpg";
import postPreviewImg from "../assets/announcements/4-0-preview.jpg";
import postLaunchingImg from "../assets/announcements/server-launching.jpg";

export const SERVER_ADDRESS = "balancedguild.com";
export const DISCORD_URL = "https://discord.balancedguild.com/";
export const TRAILER_URL = "https://youtu.be/Nj3ar4R_mPY";

export const NAV_LINKS = [
  { href: "/", label: "Home", active: true },
  { href: "/status", label: "Status" },
  { href: "/rules", label: "Rules" },
  { href: "/staff", label: "Staff" },
  { href: "/forum", label: "Forum" },
  { href: "/vote", label: "Vote" },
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

export const GAME_MODES = [
  {
    id: "duels",
    name: "Duels",
    category: "1v1 & Ranked",
    tone: "blue",
    description:
      "Classic, Custom, and Ranked Season 01 Duels with divisions, placements, and instant rematches.",
    perks: ["Season 01 Ranked ELO", "Custom Duels & Kits", "Instant Rematches"],
  },
  {
    id: "manhunt",
    name: "Arcade & Events",
    category: "4.0 Arcade",
    tone: "gold",
    description:
      "Mace Roulette, Murder Mystery, Among Us, Pillars of Fortune, Battle Box, KOTH, and Guild Wars.",
    perks: [
      "Automated In-Game Events",
      "Guild Wars & Brackets",
      "10+ Arcade Modes",
    ],
  },
  {
    id: "ffa",
    name: "FFA & RTP",
    category: "Open Combat",
    tone: "green",
    description:
      "Free For All, Crystal FFA, and Crystal RTP across Badlands, Snow, Desert, Plains, and Mushroom.",
    perks: [
      "Instant Respawn Flow",
      "Multi-Biome Crystal RTP",
      "New FFA & Duel Maps",
    ],
  },
  {
    id: "crystal",
    name: "Crystal PvP",
    category: "Zero-Delay Meta",
    tone: "violet",
    description:
      "Crystal Duels, Crystal Flat, and Diamond Crystal tuned for zero-delay totems, crystals, and spears.",
    perks: [
      "Zero-Delay Totems & Crystals",
      "Badlands, Desert & Plains",
      "Spear & Elytra Ready",
    ],
  },
];

export const PRACTICE_STANDARDS = [
  {
    title: "Zero-Delay Combat Registration",
    detail:
      "Optimized server instances for instant totems, crystal placement, spears, elytra, consumables, and smooth potion sync during peak fights.",
  },
  {
    title: "Fair Practice & Zero Pay-to-Win",
    detail:
      "Balanced practice kits paired with Season 01 Ranked ELO, Divisions, Hall of Fame placements, and automated anticheat enforcement.",
  },
  {
    title: "Guilds, Events & Community Polls",
    detail:
      "Form teams with /guild, compete in Guild Wars and automated tournaments, claim /vote crate keys, and vote on future changes.",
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
    title: "Launch Java 1.21.2+",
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
    title: "Pick a kit and queue",
    detail:
      "Join the 4.0 lobby, create a /guild, /vote for keys, and enter any mode.",
  },
];

export const FOOTER_LINKS = [
  { href: "/status", label: "Server status" },
  { href: "/rules", label: "Rules" },
  { href: "/staff", label: "Staff" },
  { href: "/forum", label: "Forum" },
  { href: "/vote", label: "Vote" },
];
