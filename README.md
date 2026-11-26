# Balance Restored

A purple-and-black redesign for the Balance Restored Alliance raiding guild. Public pages cover home, status, guild rules, staff, forum, and voting. The existing About, Standing, Progress, Recruitment, Apply, and Members URLs also have redesigned pages.

## Live site crawl

| Item | Live site | Redesign |
| --- | --- | --- |
| Colors | Near-black `#07080C`, ice blue `#14A1FD`, fire orange `#FE7A0E`, warm gold `#C89658` | Near-black `#0D0A13`, plum `#171121`, violet `#A975EC`, lavender `#DCBAFF` |
| Typography | Cormorant Garamond headings, Outfit body text | Same font pairing |
| Motifs | Alliance crest, fire-and-ice banner, split accent line, bordered cards | Original shield-and-scales mark, violet fortress, amethyst accent line, bordered cards |
| Routes | Home, About, Standing, Progress, Recruitment, Apply, Members | Adds dedicated Status, Rules, Staff, Forum, Vote, and staff panel routes |

The live site's requested new URLs, `robots.txt`, and `sitemap.xml` all served its homepage. The existing Members page had a placeholder Discord sign-in link. The redesign's Members page points to the guild Discord for Standing updates. The raid schedule, team structure, and public officer names come from the live pages. [Homepage](https://balanceguild.com/) · [Stylesheet](https://balanceguild.com/css/site.css) · [Guild principles](https://balanceguild.com/about) · [Standing](https://balanceguild.com/standing) · [Recruitment](https://balanceguild.com/recruitment)

Hero artwork was generated with the built-in imagegen tool and saved in [public/fortress.jpg](public/fortress.jpg). The brief called for an original cinematic dark fantasy painting of a medieval gothic mountain fortress with a violet aurora, lavender moon, deep charcoal and aubergine shadows, and dark negative space for the headline.

## Local development

Run `node server/local.mjs` with Node.js 24 or later, then open `http://127.0.0.1:4173`. The app has zero package dependencies. SQLite data lives in `.data/guild.sqlite`. Set `PORT` or `BG_DATABASE` to override the default port or database path.

To add the first local owner in PowerShell, choose a unique username and a password of at least 12 characters.

```powershell
$env:BG_OWNER_USERNAME = Read-Host 'Owner username'
$env:BG_OWNER_PASSWORD = Read-Host 'Owner password' -MaskInput
node server/local.mjs --create-owner
Remove-Item Env:BG_OWNER_PASSWORD
```

Sign in at `/panel`. Other local accounts can register from the forum sign-in page. The hosted version uses Sites sign-in and D1. `BG_OWNER_EMAIL` is a hosted secret and identifies the initial owner. Hosted accounts receive a generated display name that they can change under Profile. Website accounts and staff roles are independent of the guild's Discord roles.

## Staff tools

| Role | Access |
| --- | --- |
| Owner, Admin | All tools and the activity log |
| Manager | Lower-ranked roles, forum moderation, service updates, polls |
| Developer | Service updates |
| Keeper, Senior Moderator | Forum moderation and polls |
| Moderator | Forum moderation |
| Helper | Staff overview |

Role changes require lower-ranked target accounts and roles. Forum moderation supports locking, hiding, restoring, and removing replies. Polls allow one ballot per signed-in account. The public Status page starts at **Not reported** and shows staff-published updates. The Vote page starts empty until staff publish a guild poll.

Run `node scripts/build.mjs` to create the deployable Sites Worker in `dist/server/`.
