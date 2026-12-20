import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Info,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import {
  ABOUT_INFO,
  DISCORD_URL,
  SERVER_ADDRESS,
  SERVER_RULES,
  STAFF_MEMBERS,
  STAFF_TEAMS,
  STORE_INFO,
} from "../data/guild";
import ArenaOverview from "./ArenaOverview";
import GameModes from "./GameModes";
import { DiscordMark, PixelRule, StoreSprite } from "./PixelSprites";

function PageHeader({ eyebrow, title, description, onNavigate, action }) {
  return (
    <div className="border-b border-line bg-black pt-10 pb-10 sm:pt-14 sm:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-hud block text-[0.65rem] uppercase tracking-[0.16em] text-mint">
              {eyebrow}
            </span>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {description}
              </p>
            )}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function GamemodesPage({ onNavigate }) {
  return (
    <div className="min-h-[75vh] bg-ground">
      <PageHeader
        eyebrow="BALANCED 4.0 · GAMEMODES"
        title="Gamemodes"
        description="Everything in Balanced 4.0. Filter by mode, inspect all 8 Duels kits & 4 Custom Arcade minigames, or run the command in-game on balancedguild.com."
        onNavigate={onNavigate}
        action={
          <button
            type="button"
            onClick={() => onNavigate("/store")}
            className="inline-flex h-10 items-center gap-2 border border-mint/50 bg-[#05110a] px-4 text-xs font-semibold text-mint transition-colors hover:border-mint"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cosmetics Store (No P2W)</span>
          </button>
        }
      />
      <GameModes standalone onNavigate={onNavigate} />
    </div>
  );
}

export function StatusPage({
  probe,
  onCopyIp,
  onRefreshProbe,
  refreshingProbe,
  theme,
  onNavigate,
}) {
  return (
    <div className="min-h-[75vh] bg-ground">
      <PageHeader
        eyebrow="LIVE QUERY · MCSTATUS.IO"
        title="Server Status"
        description="Live connection probe for balancedguild.com (Port 25565), active player list, target 19.9+ TPS standards, and instant IP copy."
        onNavigate={onNavigate}
      />
      <ArenaOverview
        probe={probe}
        onCopyIp={onCopyIp}
        onRefreshProbe={onRefreshProbe}
        refreshingProbe={refreshingProbe}
        theme={theme}
        standalone
        onNavigate={onNavigate}
      />
    </div>
  );
}

export function RulesPage({ theme = "white", onNavigate }) {
  const isPurple = theme === "purple";
  return (
    <div className="min-h-[75vh] bg-ground">
      <PageHeader
        eyebrow="SERVER RULES · BALANCED 4.0"
        title="Rules"
        description="Read once so you don't get muted or banned later. These rules apply across all gamemodes, forums, and Discord."
        onNavigate={onNavigate}
        action={
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#727ef7]/50 bg-[#5865F2] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#4752C4]"
          >
            <DiscordMark className="h-4 w-4" />
            <span>Appeals on Discord</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        }
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVER_RULES.map((rule) => (
              <article
                key={rule.num}
                className={`border border-[#20202a] border-l-2 bg-black p-6 ${
                  isPurple ? "border-l-[#b794ff]/75" : "border-l-white/45"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-hud text-[0.65rem] tracking-[0.14em] text-muted">
                    RULE {rule.num}
                  </span>
                  <BookOpen className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                </div>
                <h2 className="font-display mt-2 text-lg font-bold text-white">
                  {rule.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {rule.detail}
                </p>
              </article>
            ))}
          </div>

          <PixelRule className="my-8" />

          <div className="flex flex-col justify-between gap-4 border border-[#20202a] border-l-2 border-l-mint bg-black p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-description">
                By playing on <code className="font-pixel text-white">{SERVER_ADDRESS}</code>, you
                agree to these standards. Real humans review ban and mute appeals with evidence on Discord.
              </p>
            </div>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center gap-2 border border-line-light bg-[#050508] px-4 text-xs font-semibold text-white transition-colors hover:border-white"
            >
              <span>Open Discord</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export function StaffPage({ theme = "white", onNavigate }) {
  const isPurple = theme === "purple";
  return (
    <div className="min-h-[75vh] bg-ground">
      <PageHeader
        eyebrow="OWNER & MANAGEMENT"
        title="Staff"
        description="The owners, developers, and teams behind BalancedGuild."
        onNavigate={onNavigate}
        action={
          <div className="flex flex-wrap gap-2">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#727ef7]/50 bg-[#5865F2] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#4752C4]"
            >
              <DiscordMark className="h-4 w-4" />
              <span>Support on Discord</span>
            </a>
            <a
              href="/panel"
              className="inline-flex h-10 items-center gap-2 border border-line-light bg-black px-4 text-xs font-semibold text-white transition-colors hover:border-white"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Staff Panel</span>
            </a>
          </div>
        }
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8 lg:px-10">
          <div>
            <span className="font-hud text-[0.65rem] uppercase tracking-[0.14em] text-muted">
              Founders &amp; Core Leadership
            </span>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {STAFF_MEMBERS.map((member) => (
                <article
                  key={member.name}
                  className={`border border-[#20202a] border-l-2 bg-black p-6 ${
                    isPurple ? "border-l-[#b794ff]" : "border-l-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line-light bg-[#060609] font-mc-five text-xs font-bold text-white">
                        {member.initials}
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-bold text-white">
                          {member.name}
                        </h2>
                        <p className="font-mono text-xs text-muted">
                          IGN: {member.ign} · {member.role}
                        </p>
                      </div>
                    </div>

                    <a
                      href={member.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-line-light bg-[#050508] px-3 py-1.5 text-xs font-semibold text-description transition-colors hover:border-white hover:text-white"
                    >
                      <span>{member.linkLabel}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-line bg-[#040406] px-2.5 py-0.5 font-hud text-[0.62rem] uppercase tracking-wider text-description"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <PixelRule />

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Users className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>Team Structure</span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {STAFF_TEAMS.map((team) => (
                <article
                  key={team.name}
                  className="border border-[#20202a] bg-black p-5"
                >
                  <h3 className="font-display text-lg font-bold text-white">
                    {team.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {team.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {team.roles.map((role) => (
                      <span
                        key={role}
                        className="border border-line bg-[#040406] px-2 py-0.5 text-[11px] text-description"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage({ theme = "white", onNavigate }) {
  const isPurple = theme === "purple";
  return (
    <div className="min-h-[75vh] bg-ground">
      <PageHeader
        eyebrow="SINCE 2022 · BALANCED 4.0"
        title="About BalancedGuild"
        description={ABOUT_INFO.summary}
        onNavigate={onNavigate}
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8 lg:px-10">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {ABOUT_INFO.facts.map((fact) => (
              <div
                key={fact.label}
                className="border border-[#20202a] bg-black p-5"
              >
                <dt className="font-hud text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  {fact.label}
                </dt>
                <dd className="font-display mt-2 text-xl font-bold text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <PixelRule />

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-mint">
              <Info className="h-4 w-4" aria-hidden="true" />
              <span className="font-hud uppercase tracking-[0.14em]">
                How We Run It · What We Stick To
              </span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STORE_INFO.guarantees.map((item, idx) => (
                <article
                  key={item.label}
                  className={`border border-[#20202a] border-l-2 bg-black p-5 ${
                    idx === 0
                      ? "border-l-mint"
                      : isPurple
                        ? "border-l-[#b794ff]/65"
                        : "border-l-white/40"
                  }`}
                >
                  <span className="font-hud block text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </span>
                  <h2 className="font-display mt-2 text-base font-bold text-white">
                    {item.value}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function StorePage({ theme = "white", onNavigate }) {
  const isPurple = theme === "purple";
  return (
    <div className="min-h-[75vh] bg-ground">
      <PageHeader
        eyebrow="ZERO PAY-TO-WIN · STORE.BALANCEDGUILD.COM"
        title={STORE_INFO.title}
        description={STORE_INFO.subtitle}
        onNavigate={onNavigate}
        action={
          <a
            href={STORE_INFO.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center border border-mint/70 bg-[#05110a] text-xs font-semibold text-white transition-colors hover:border-mint"
          >
            <span className="inline-flex items-center gap-2 px-4">
              <ShoppingBag className="h-4 w-4 text-mint" aria-hidden="true" />
              <span>Visit store.balancedguild.com</span>
            </span>
            <span className="flex h-full w-9 items-center justify-center border-l border-mint/30 text-mint">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        }
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 border border-[#20202a] border-l-2 border-l-mint bg-black p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line-light bg-[#05110a]">
                <StoreSprite className="h-8 w-8" />
              </span>
              <div>
                <span className="font-hud text-[0.62rem] uppercase tracking-[0.14em] text-mint">
                  Official Balanced 4.0 Policy
                </span>
                <h2 className="font-display mt-1 text-xl font-bold text-white">
                  Cosmetics &amp; QoL Only — Zero Competitive Advantage
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                  Supporting the server helps keep BalancedGuild running at 19.9+
                  TPS with custom 4.0 modes and clean arenas. No kits, stats, or
                  combat perks are ever sold.
                </p>
              </div>
            </div>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center gap-2 border border-line-light bg-[#050508] px-4 text-xs font-semibold text-white transition-colors hover:border-white"
            >
              <DiscordMark className="h-4 w-4" />
              <span>Store Support on Discord</span>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STORE_INFO.guarantees.map((item, idx) => (
              <article
                key={item.label}
                className={`border border-[#20202a] border-l-2 bg-black p-5 ${
                  idx === 0
                    ? "border-l-mint"
                    : isPurple
                      ? "border-l-[#b794ff]/65"
                      : "border-l-white/40"
                }`}
              >
                <span className="font-hud block text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </span>
                <h3 className="font-display mt-2 text-base font-bold text-white">
                  {item.value}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
