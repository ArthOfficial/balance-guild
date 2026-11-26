# Balance Guild

The website for the Balance Guild Minecraft PvP practice server. It covers Home, Status, Rules, Staff, Forum, and Vote, with separate staff tools.

- Minecraft Java server: `balancedguild.com`
- Discord: [discord.balancedguild.com](https://discord.balancedguild.com/)
- Modes: Duels, Manhunt, FFA, and Crystal PvP

## Local development

Run `node server/local.mjs` with Node.js 24 or later. The default address is `http://127.0.0.1:4173`. Set `PORT` to use a different port or `BG_DATABASE` to replace the default SQLite file at `.data/guild.sqlite`.

Create the first local owner account in PowerShell.

```powershell
$env:BG_OWNER_USERNAME = Read-Host 'Owner username'
$env:BG_OWNER_PASSWORD = Read-Host 'Owner password' -MaskInput
node server/local.mjs --create-owner
Remove-Item Env:BG_OWNER_PASSWORD
```

Sign in at `/panel`. Local forum users can register from the sign-in page. The hosted site uses Sites sign-in and D1. The `BG_OWNER_EMAIL` secret identifies the initial hosted owner. Hosted members can set a public display name under Profile.

## Status and voting

The [Java status API](https://mcstatus.io/docs#java-status) supplies reachability and player counts. Status displays staff updates separately. Live TPS requires game-server telemetry. Vote supports community polls with one ballot per account.

## Staff roles

| Role | Staff tools |
| --- | --- |
| Owner, Admin | All tools and the activity log |
| Manager | Lower-ranked roles, moderation, status, polls |
| Developer | Status |
| Community Lead, Senior Moderator | Moderation and polls |
| Moderator | Moderation |
| Helper | Staff overview |

Run `node scripts/build.mjs` to produce the Sites Worker under `dist/server/`.
