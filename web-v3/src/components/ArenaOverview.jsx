import { useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  RotateCw,
  ShieldCheck,
  Swords,
  Trophy,
  Zap,
} from "lucide-react";
import {
  DISCORD_URL,
  PRACTICE_STANDARDS,
  SERVER_ADDRESS,
  SERVER_SINCE,
  STORE_URL,
} from "../data/guild";
import { ArenaCoreSprite, DiscordMark, PixelRule } from "./PixelSprites";

import StatusTag from "./StatusTag";

const TARGET_TICKS = Array.from({ length: 10 }, (_, index) => index);

const PILLAR_META = [
  { tag: "COMBAT ENGINE", icon: Zap },
  { tag: "FAIR INTEGRITY", icon: Swords },
  { tag: "GUILDS & EVENTS", icon: Trophy },
];

export default function ArenaOverview({
  probe,
  onCopyIp,
  onRefreshProbe,
  refreshingProbe = false,
  theme = "white",
  standalone = false,
  onNavigate,
}) {
  const [copied, setCopied] = useState(false);
  const isOnline = probe.state === "online";
  const isPurple = theme === "purple";

  const handleCopy = async () => {
    if (!onCopyIp) return;
    const ok = await onCopyIp();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const capacityPercent =
    probe.onlineCount !== null && probe.maxPlayers
      ? Math.min(
          100,
          Math.max(4, Math.round((probe.onlineCount / probe.maxPlayers) * 100)),
        )
      : 0;

  const borderVars = isPurple
    ? {
        "--mode-edge": "#b794ff",
        "--mode-corner": "#d8c4ff",
        "--mode-edge-mid": "rgba(183, 148, 255, 0.45)",
        "--mode-edge-soft": "rgba(183, 148, 255, 0.16)",
        "--mode-edge-mid-hover": "rgba(216, 196, 255, 0.65)",
        "--mode-edge-soft-hover": "rgba(183, 148, 255, 0.28)",
      }
    : {
        "--mode-edge": "#d4d4dc",
        "--mode-corner": "#ffffff",
        "--mode-edge-mid": "rgba(255, 255, 255, 0.35)",
        "--mode-edge-soft": "rgba(255, 255, 255, 0.14)",
        "--mode-edge-mid-hover": "rgba(255, 255, 255, 0.55)",
        "--mode-edge-soft-hover": "rgba(255, 255, 255, 0.24)",
      };

  return (
    <section
      id="standards"
      aria-labelledby="standards-heading"
      className={standalone ? "bg-ground py-12 lg:py-16" : "bg-ground py-16 lg:py-20"}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {!standalone && (
          <>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex min-w-0 items-start gap-4 sm:items-center">
                <span
                  className={`flex h-13 w-13 shrink-0 items-center justify-center border border-[#252531] border-l-2 bg-black ${
                    isPurple ? "border-l-[#b794ff]" : "border-l-white"
                  }`}
                >
                  <ArenaCoreSprite className="h-9 w-9" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="standards-heading"
                    className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl"
                  >
                    Built for consistent fights
                  </h2>
                  <p className="mt-1.5 max-w-xl text-[0.92rem] text-muted">
                    Every arena prioritizes predictable server ticks, balanced
                    kits, and clear moderation so matches reflect skill alone.
                  </p>
                </div>
              </div>

              <a
                href="/status"
                onClick={(event) => {
                  if (onNavigate && !event.metaKey && !event.ctrlKey) {
                    event.preventDefault();
                    onNavigate("/status");
                  }
                }}
                className={`inline-flex h-10 w-fit shrink-0 whitespace-nowrap items-center border border-line-light bg-black text-xs font-semibold text-ink transition-colors hover:bg-lift ${
                  isPurple ? "hover:border-[#b794ff]" : "hover:border-white"
                }`}
              >
                <span className="px-3.5">Status page</span>
                <span
                  className={`flex h-full w-9 items-center justify-center border-l border-line-light ${
                    isPurple ? "text-[#b794ff]" : "text-white"
                  }`}
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <PixelRule className="mt-6 mb-8" />
          </>
        )}

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="grid gap-4">
              {PRACTICE_STANDARDS.map((item, idx) => {
                const meta = PILLAR_META[idx] ?? PILLAR_META[0];
                const Icon = meta.icon;
                return (
                  <article
                    key={item.title}
                    className={`motion-surface group border border-[#20202a] border-l-2 bg-black p-5 ${
                      isPurple
                        ? "border-l-[#8b5cf6]/50 hover:border-[#3c2b63] hover:border-l-[#b794ff]"
                        : "border-l-white/35 hover:border-[#383846] hover:border-l-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center border border-[#22222c] bg-black ${
                            isPurple ? "text-[#d8c4ff]" : "text-white"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-hud block text-[0.6rem] tracking-[0.12em] text-muted">
                            0{idx + 1} · {meta.tag}
                          </span>
                          <h3
                            className={`font-display mt-0.5 text-[1.06rem] font-bold text-white transition-colors ${
                              isPurple ? "group-hover:text-[#d8c4ff]" : ""
                            }`}
                          >
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="flex items-center gap-3.5 border border-[#20202a] border-l-2 border-l-mint bg-black px-4 py-3.5">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-mint"
                aria-hidden="true"
              />
              <p className="text-[0.83rem] leading-relaxed text-description">
                Combat macros, autoclickers, and unfair clients are prohibited
                across all queues.
              </p>
            </div>
          </div>

          <aside
            aria-label="Live server summary"
            aria-busy={refreshingProbe}
            style={borderVars}
            className="telemetry-console mode-half-border h-full lg:col-span-5"
          >
            <span className="telemetry-scan" aria-hidden="true" />
            <div className="flex h-full flex-col justify-between bg-black p-5 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center border border-[#242430] bg-black text-mint">
                      <Activity className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-base font-bold leading-tight text-white">
                        Live telemetry
                      </p>
                      <p className="text-xs text-muted">
                        Java Edition · Port 25565
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusTag
                      label={isOnline ? "Online" : probe.label}
                      borderAccentClass={
                        isOnline ? "border-l-mint" : "border-l-sky"
                      }
                      dotClass={isOnline ? "bg-mint" : "bg-sky"}
                      textClass={isOnline ? "text-[#b8f0cb]" : "text-[#9ff3f7]"}
                      pulse={isOnline}
                    />
                    {onRefreshProbe && (
                      <button
                        type="button"
                        onClick={onRefreshProbe}
                        disabled={refreshingProbe}
                        aria-label="Refresh server status"
                        title="Refresh server status"
                        className="inline-flex h-7 w-7 items-center justify-center border border-[#252531] bg-black text-muted transition-colors hover:border-white hover:text-white disabled:opacity-50"
                      >
                        <RotateCw
                          className={`h-3.5 w-3.5 ${
                            refreshingProbe ? "animate-spin text-mint" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="border border-line bg-[#030305] p-3.5">
                    <span className="font-hud block text-[0.6rem] tracking-wider text-muted">
                      Players online
                    </span>
                    <div className="mt-1.5 flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-2xl font-bold leading-none text-white">
                        {probe.players ?? "—"}
                      </span>
                      {probe.maxPlayers ? (
                        <span className="text-xs font-medium text-muted">
                          / {probe.maxPlayers}
                        </span>
                      ) : null}
                    </div>
                    <div
                      className="mt-2.5 h-1.5 w-full overflow-hidden bg-[#15151d]"
                      aria-hidden="true"
                    >
                      <div
                        style={{
                          transformOrigin: "left center",
                          transform: `scaleX(${capacityPercent / 100})`,
                        }}
                        className="h-full w-full bg-mint"
                      />
                    </div>
                  </div>

                  <div className="border border-line bg-[#030305] p-3.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-hud text-[0.6rem] tracking-wider text-muted">
                        {probe.tps !== null ? "Live TPS" : "Target TPS"}
                      </span>
                      <span className="font-hud text-[0.62rem] text-mint">
                        {probe.tps !== null ? probe.tps.toFixed(1) : "19.9+"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-lg font-bold leading-none text-mint">
                      {probe.tps !== null
                        ? `${probe.tps.toFixed(1)} TPS`
                        : "19.9+ TPS"}
                    </p>
                    <div
                      className="mt-2.5 flex h-2.5 items-end gap-1"
                      aria-hidden="true"
                    >
                      {TARGET_TICKS.map((idx) => (
                        <span key={idx} className="h-full flex-1 bg-mint/85" />
                      ))}
                    </div>
                  </div>
                </div>

                {probe.samplePlayers?.length > 0 && (
                  <div className="mt-3 border border-line bg-[#030305] px-3.5 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hud text-[0.58rem] tracking-wider text-muted">
                        Live players · auto-sync 25s
                      </span>
                      <span className="text-[11px] font-medium text-mint">
                        {probe.onlineCount &&
                        probe.onlineCount > probe.samplePlayers.length
                          ? `+${(probe.onlineCount - probe.samplePlayers.length).toLocaleString()} in queues`
                          : `${probe.samplePlayers.length} active`}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {probe.samplePlayers.map((playerName) => (
                        <span
                          key={playerName}
                          title={`${playerName} — Online on balancedguild.com`}
                          className="inline-flex items-center gap-1.5 border border-[#22222c] bg-black px-1.5 py-0.5 text-[11px] text-description"
                        >
                          <img
                            src={`https://crafthead.net/helm/${encodeURIComponent(playerName)}/20`}
                            alt=""
                            width="14"
                            height="14"
                            loading="lazy"
                            className="pixel-art h-3.5 w-3.5 shrink-0"
                          />
                          <span className="max-w-[5.5rem] truncate">
                            {playerName}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <dl className="mt-4 divide-y divide-line border border-line bg-[#030305]">
                  <div className="flex items-center justify-between gap-2 px-4 py-3">
                    <dt className="text-xs font-medium text-muted">
                      Server IP
                    </dt>
                    <dd className="flex items-center gap-2">
                      <code
                        className={`font-pixel text-[0.82rem] ${
                          isPurple ? "text-[#d8c4ff]" : "text-white"
                        }`}
                      >
                        {SERVER_ADDRESS}
                      </code>
                      {onCopyIp && (
                        <button
                          type="button"
                          onClick={handleCopy}
                          aria-label="Copy server IP"
                          className="inline-flex h-6 w-6 items-center justify-center border border-[#252531] bg-black text-muted transition-colors hover:border-white hover:text-white"
                        >
                          {copied ? (
                            <Check
                              className="h-3 w-3 text-mint"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy className="h-3 w-3" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-3">
                    <dt className="text-xs font-medium text-muted">
                      4.0 Lineup
                    </dt>
                    <dd className="text-xs font-semibold text-ink">
                      Duels · Arcade · Guild Wars · FFA/RTP · Crystal
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-3">
                    <dt className="text-xs font-medium text-muted">
                      Store Policy
                    </dt>
                    <dd className="text-xs font-semibold text-mint">
                      Cosmetics only · Zero P2W
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-3">
                    <dt className="text-xs font-medium text-muted">
                      Client &amp; Release
                    </dt>
                    <dd className="text-xs font-semibold text-ink">
                      Java 1.21+ · Balanced 4.0 (Est. {SERVER_SINCE})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-3">
                    <dt className="text-xs font-medium text-muted">
                      Network core
                    </dt>
                    <dd className="text-xs font-semibold text-description truncate">
                      {probe.version ?? "Dhronee 1.21.11"}
                    </dd>
                  </div>
                  {probe.motd && (
                    <div className="flex items-center justify-between gap-2 px-4 py-3">
                      <dt className="text-xs font-medium text-muted">MOTD</dt>
                      <dd className="text-xs font-medium text-description truncate">
                        {probe.motd}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 pt-1">
                <a
                  href={standalone ? STORE_URL : "/store"}
                  target={standalone ? "_blank" : undefined}
                  rel={standalone ? "noopener noreferrer" : undefined}
                  onClick={(event) => {
                    if (!standalone && onNavigate && !event.metaKey && !event.ctrlKey) {
                      event.preventDefault();
                      onNavigate("/store");
                    }
                  }}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 border border-[#2b2b36] bg-black px-4 text-xs font-semibold text-white transition-colors hover:bg-lift ${
                    isPurple ? "hover:border-[#b794ff]" : "hover:border-mint"
                  }`}
                >
                  <span>Cosmetics Store</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-mint"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#727ef7]/50 bg-[#5865F2] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#4752C4]"
                >
                  <DiscordMark className="h-4 w-4 text-white" />
                  <span>Discord</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
