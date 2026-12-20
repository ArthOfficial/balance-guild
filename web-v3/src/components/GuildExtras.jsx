import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Info,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import {
  ABOUT_INFO,
  DISCORD_URL,
  SERVER_RULES,
  STAFF_MEMBERS,
  STORE_INFO,
} from "../data/guild";
import { DiscordMark, PixelRule, StoreSprite } from "./PixelSprites";

const HANDBOOK_TABS = [
  { id: "rules", label: "Rules (07)", icon: BookOpen },
  { id: "staff", label: "Owner & Staff", icon: Users },
  { id: "about", label: "About (Est. 2022)", icon: Info },
];

export default function GuildExtras({ theme = "white" }) {
  const [tab, setTab] = useState("rules");
  const isPurple = theme === "purple";

  return (
    <>
      {/* ==================== COSMETICS STORE (NO P2W) ==================== */}
      <section
        id="store"
        aria-labelledby="store-heading"
        className="bg-ground py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex min-w-0 items-start gap-4 sm:items-center">
              <span
                className={`flex h-13 w-13 shrink-0 items-center justify-center border border-[#252531] border-l-2 bg-black ${
                  isPurple ? "border-l-[#b794ff]" : "border-l-mint"
                }`}
              >
                <StoreSprite className="h-9 w-9" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-hud border border-mint/35 bg-[#06110b] px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.14em] text-mint">
                    {STORE_INFO.badge}
                  </span>
                  <span className="font-hud text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                    store.balancedguild.com
                  </span>
                </div>
                <h2
                  id="store-heading"
                  className="font-display mt-1.5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl"
                >
                  {STORE_INFO.title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-[0.92rem] text-muted">
                  {STORE_INFO.subtitle}
                </p>
              </div>
            </div>

            <a
              href={STORE_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-11 w-fit shrink-0 whitespace-nowrap items-center border bg-black text-xs font-semibold text-white transition-colors hover:bg-lift ${
                isPurple
                  ? "border-[#b794ff]/70 hover:border-[#d8c4ff]"
                  : "border-mint/70 hover:border-mint"
              }`}
            >
              <span className="inline-flex items-center gap-2 px-4">
                <ShoppingBag className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
                <span>Open Cosmetics Store</span>
              </span>
              <span className="flex h-full w-9 items-center justify-center border-l border-line-light text-mint">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>

          <PixelRule className="mt-6 mb-8" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STORE_INFO.guarantees.map((item, idx) => (
              <article
                key={item.label}
                className={`border border-[#20202a] border-l-2 bg-black p-5 ${
                  idx === 0
                    ? "border-l-mint"
                    : isPurple
                      ? "border-l-[#b794ff]/60"
                      : "border-l-white/40"
                }`}
              >
                <span className="font-hud block text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </span>
                <h3 className="font-display mt-2 text-base font-bold text-white">
                  {item.value}
                </h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== RULES, STAFF & ABOUT HANDBOOK ==================== */}
      <section
        id="guild-info"
        aria-labelledby="guild-info-heading"
        className="border-t border-line bg-ground py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-hud text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                Server Standards · Management · Since 2022
              </span>
              <h2
                id="guild-info-heading"
                className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl"
              >
                Rules, Staff &amp; About
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Guild handbook sections"
              className="flex flex-wrap gap-2"
            >
              {HANDBOOK_TABS.map(({ id, label, icon: Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(id)}
                    className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[var(--page-accent)] bg-lift text-white"
                        : "border-line-light bg-black text-muted hover:border-white/50 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <PixelRule className="mt-6 mb-8" />

          {tab === "rules" && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SERVER_RULES.map((rule) => (
                  <article
                    key={rule.num}
                    className={`border border-[#20202a] border-l-2 bg-black p-5 ${
                      isPurple ? "border-l-[#b794ff]/65" : "border-l-white/40"
                    }`}
                  >
                    <span className="font-hud text-[0.62rem] tracking-[0.14em] text-muted">
                      RULE {rule.num}
                    </span>
                    <h3 className="font-display mt-1.5 text-base font-bold text-white">
                      {rule.title}
                    </h3>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">
                      {rule.detail}
                    </p>
                  </article>
                ))}
              </div>

              <div className="flex flex-col justify-between gap-3 border border-[#20202a] border-l-2 border-l-mint bg-black px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-description">
                    By playing on balancedguild.com, you agree to these standards.
                    Real humans review ban and mute appeals with evidence on Discord.
                  </p>
                </div>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 shrink-0 items-center gap-2 border border-line-light bg-[#050508] px-3.5 text-xs font-semibold text-white transition-colors hover:border-white"
                >
                  <DiscordMark className="h-3.5 w-3.5" />
                  <span>Appeals on Discord</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {tab === "staff" && (
            <div className="space-y-4">
              <div className="grid gap-5 md:grid-cols-2">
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
                          <h3 className="font-display text-xl font-bold text-white">
                            {member.name}
                          </h3>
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

              <div className="flex flex-wrap items-center justify-between gap-3 border border-line bg-black px-5 py-4 text-xs text-muted">
                <span>Need help, reports, or staff support?</span>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white hover:underline"
                >
                  <DiscordMark className="h-3.5 w-3.5" />
                  <span>Support on Discord</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {tab === "about" && (
            <div className="grid gap-5 lg:grid-cols-12">
              <div
                className={`border border-[#20202a] border-l-2 bg-black p-6 lg:col-span-7 ${
                  isPurple ? "border-l-[#b794ff]" : "border-l-white"
                }`}
              >
                <span className="font-hud text-[0.62rem] uppercase tracking-[0.14em] text-mint">
                  {ABOUT_INFO.since}
                </span>
                <h3 className="font-display mt-2 text-xl font-bold text-white">
                  About BalancedGuild
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {ABOUT_INFO.summary}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-3 lg:col-span-5">
                {ABOUT_INFO.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border border-[#20202a] bg-black p-4"
                  >
                    <dt className="font-hud text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="font-display mt-1.5 text-base font-bold text-white">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
