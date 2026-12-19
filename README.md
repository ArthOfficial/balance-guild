<div align="center">

![Balance Guild Hero Banner](./docs/images/hero-banner.jpg)

# Balance Guild

**Official web platform for the Balance Guild Minecraft Java PvP practice server — featuring live server telemetry, rules, community forum, voting polls, and role-based staff moderation tools.**

[![Node.js >=24](https://img.shields.io/badge/Node.js-%3E%3D24-f59e0b?style=flat-square&logo=node.js&logoColor=white)](./package.json)
[![Minecraft Java](https://img.shields.io/badge/Server-balancedguild.com-10b981?style=flat-square)](https://balancedguild.com)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.balancedguild.com/)

</div>

---

> **Visual Overview:** Showcases the Balance Guild web platform for `balancedguild.com`, highlighting its four signature competitive PvP modes (**Duels**, **Crystal PvP**, **Manhunt**, and **FFA**) alongside live server reachability status.

## Server Info

- **Minecraft Java Server:** `balancedguild.com`
- **Discord Community:** [discord.balancedguild.com](https://discord.balancedguild.com/)
- **Game Modes:** Duels, Manhunt, FFA, and Crystal PvP
- **Portal Sections:** Home, Live Status, Rules, Staff Directory, Forum, Voting, and Staff Panel (`/panel`)

---

## Local Development

Run `node server/local.mjs` with **Node.js 24 or later**. The default address is `http://127.0.0.1:4173`. Set `PORT` to use a different port or `BG_DATABASE` to replace the default SQLite file at `.data/guild.sqlite`.

Create the first local owner account in PowerShell:

```powershell
$env:BG_OWNER_USERNAME = Read-Host 'Owner username'
$env:BG_OWNER_PASSWORD = Read-Host 'Owner password' -MaskInput
node server/local.mjs --create-owner
Remove-Item Env:BG_OWNER_PASSWORD
```

Sign in at `/panel`. Local forum users can register from the sign-in page. The hosted site uses Sites sign-in and D1, where the `BG_OWNER_EMAIL` secret identifies the initial hosted owner and members can set a public display name under **Profile**.

---

## Status & Voting

- **Live Server Status:** Powered by the [Java status API](https://mcstatus.io/docs#java-status) for reachability and player counts, with staff incident updates displayed separately (live TPS requires game-server telemetry).
- **Community Voting:** Supports community polls enforced at one ballot per account.

---

## Staff Roles & Permissions

| Role | Staff Panel Capabilities |
| :--- | :--- |
| **Owner, Admin** | All tools and the complete activity audit log |
| **Manager** | Lower-ranked roles, moderation, status updates, and polls |
| **Developer** | Server status management |
| **Community Lead, Senior Moderator** | Community moderation and polls |
| **Moderator** | Moderation tools |
| **Helper** | Staff overview |

---

## Production Build

```bash
node scripts/build.mjs
```

Produces the Sites Worker bundle under `dist/server/`.
