import { useMotionSettings } from "./MotionSettings";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "../motion";
import { ArrowRight, ChevronDown, Sparkles, Terminal } from "lucide-react";
import gamemodesEmblem from "../assets/gamemodes-emblem.png";
import { ARCADE_MINIGAMES, DUEL_KITS, GAME_MODES } from "../data/guild";
import { ModeSprite, PixelRule } from "./PixelSprites";

const COLORS = {
  blue: "#add4f7",
  gold: "#f2cd9a",
  green: "#a6dfba",
  violet: "#c5a9ff",
};

const FILTER_TABS = [
  { id: "all", label: "All Modes" },
  ...GAME_MODES.map((m) => ({ id: m.id, label: m.shortLabel || m.name })),
];

function ModeCard({ mode }) {
  const { motion, reduced } = useMotionSettings();
  const card = useRef(null);
  const art = useRef(null);
  const opener = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(hover: hover) and (pointer: fine)",
        () => {
          if (reduced) return;
          const element = card.current;
          const image = art.current;
          const sprite = image.querySelector(".mode-sprite");
          const xTo = gsap.quickTo(image, "x", {
            duration: 0.55,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(image, "y", {
            duration: 0.55,
            ease: "power3.out",
          });
          const rotateX = gsap.quickTo(image, "rotationX", {
            duration: 0.55,
            ease: "power3.out",
          });
          const rotateY = gsap.quickTo(image, "rotationY", {
            duration: 0.55,
            ease: "power3.out",
          });
          gsap.set(image, { transformPerspective: 500 });
          const reactions = {
            duels: { rotation: -14, x: 5, scale: 1.14 },
            manhunt: { rotationY: 28, rotation: 8, scale: 1.15 },
            guilds: { y: -8, rotation: -6, scale: 1.15 },
            ffa: { y: -10, rotation: -4, scale: 1.14 },
            crystal: { y: -9, rotation: 10, scale: 1.16 },
          };
          const gesture = gsap
            .timeline({
              paused: true,
              defaults: { duration: 0.4, ease: "power3.out" },
            })
            .to(sprite, reactions[mode.id] || reactions.duels)
            .to(
              element.querySelector(".mode-crosshair"),
              {
                opacity: 1,
                scale: 1.15,
                rotation: mode.id === "crystal" ? 45 : -5,
              },
              0,
            );
          const move = (event) => {
            const rect = element.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            xTo(x * 22);
            yTo(y * 14);
            rotateX(-y * 18);
            rotateY(x * 24);
          };
          const enter = () => gesture.play();
          const leave = () => {
            xTo(0);
            yTo(0);
            rotateX(0);
            rotateY(0);
            if (!element.matches(":focus-within")) gesture.reverse();
          };
          const blur = (event) => {
            if (
              !element.contains(event.relatedTarget) &&
              !element.matches(":hover")
            )
              gesture.reverse();
          };
          element.addEventListener("pointerenter", enter);
          element.addEventListener("pointermove", move);
          element.addEventListener("pointerleave", leave);
          element.addEventListener("focusin", enter);
          element.addEventListener("focusout", blur);
          return () => {
            element.removeEventListener("pointerenter", enter);
            element.removeEventListener("pointermove", move);
            element.removeEventListener("pointerleave", leave);
            element.removeEventListener("focusin", enter);
            element.removeEventListener("focusout", blur);
          };
        },
        card,
      );
      return () => media.revert();
    },
    { scope: card, dependencies: [mode.id, motion], revertOnUpdate: true },
  );

  return (
    <article
      data-mode={mode.id}
      data-expanded={expanded}
      ref={card}
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          setExpanded(false);
          opener.current.focus({ preventScroll: true });
        }
      }}
      className="mode-card group flex h-full flex-col border border-line-light bg-black p-5"
      style={{ "--mode-color": COLORS[mode.tone] }}
    >
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-label={"Explore " + mode.name}
        aria-controls={"mode-" + mode.id}
        aria-expanded={expanded}
        className="mode-stage relative flex h-28 w-full shrink-0 items-center justify-center overflow-hidden border-b border-line"
      >
        <span className="mode-crosshair" aria-hidden="true" />
        <div ref={art} className="mode-art">
          <div data-mode-art>
            <div className="mode-selection">
              <span className="mode-sprite block">
                <ModeSprite id={mode.id} className="h-16 w-16" />
              </span>
            </div>
          </div>
        </div>
      </button>
      <div className="mode-content relative mt-5 flex-1 overflow-hidden">
        <div className="mode-overview" aria-hidden={expanded}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="text-[0.68rem] font-semibold"
              style={{ color: COLORS[mode.tone] }}
            >
              {mode.category}
            </span>
          </div>
          <h3 className="font-display mt-2 text-xl font-bold leading-snug text-white">
            {mode.name}
          </h3>
          {mode.commands?.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {mode.commands.map((cmd) => (
                <code
                  key={cmd}
                  className="inline-flex items-center gap-1 border border-[#242430] bg-[#060609] px-2 py-0.5 font-mono text-[0.68rem] text-description"
                >
                  {cmd}
                </code>
              ))}
            </div>
          )}
          <p className="mt-3 flex-1 text-[0.87rem] leading-relaxed text-muted">
            {mode.description}
          </p>
        </div>
        <div
          id={"mode-" + mode.id}
          aria-hidden={!expanded}
          inert={!expanded}
          data-lenis-prevent
          className="mode-drawer"
        >
          <h3 className="font-display mb-3 text-lg font-bold text-white">
            {mode.name}
          </h3>
          {mode.commands?.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {mode.commands.map((cmd) => (
                <code
                  key={cmd}
                  className="border border-[#242430] bg-[#060609] px-2 py-0.5 font-mono text-[0.68rem]"
                  style={{ color: COLORS[mode.tone] }}
                >
                  {cmd}
                </code>
              ))}
            </div>
          )}
          <ul className="mode-perks space-y-2 pb-2 text-[0.8rem] text-muted">
            {mode.perks.map((perk) => (
              <li key={perk} className="flex gap-2.5">
                <span
                  className="mt-1.5 h-1 w-1 shrink-0 bg-current"
                  style={{ color: COLORS[mode.tone] }}
                  aria-hidden="true"
                />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        ref={opener}
        type="button"
        className="mode-toggle mt-4 flex min-h-11 w-full shrink-0 items-center justify-between gap-2 border-t border-line pt-3 text-xs font-semibold text-description"
        aria-label={(expanded ? "Close " : "Explore ") + mode.name + " details"}
        aria-controls={"mode-" + mode.id}
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? "Back to overview" : "Explore this mode"}
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </article>
  );
}

export default function GameModes({ standalone = false, onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleModes =
    !standalone || activeFilter === "all"
      ? GAME_MODES
      : GAME_MODES.filter((mode) => mode.id === activeFilter);

  const showDuelsKits =
    standalone && (activeFilter === "all" || activeFilter === "duels");
  const showArcadeGames =
    standalone && (activeFilter === "all" || activeFilter === "manhunt");

  return (
    <section
      id="modes"
      aria-labelledby="modes-heading"
      className={standalone ? "bg-ground py-12 lg:py-16" : "bg-ground py-16 lg:py-20"}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {!standalone && (
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex items-center gap-4">
              <img
                src={gamemodesEmblem}
                alt=""
                className="pixel-art h-12 w-12 object-contain"
              />
              <div>
                <h2
                  id="modes-heading"
                  className="font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  What&apos;s in Balanced 4.0
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Duels, Custom Arcade, Guild Wars, FFA &amp; RTP, and Crystal
                  PvP — click View All Modes for kits &amp; minigames.
                </p>
              </div>
            </div>
            <a
              href="/gamemodes"
              onClick={(event) => {
                if (onNavigate && !event.metaKey && !event.ctrlKey) {
                  event.preventDefault();
                  onNavigate("/gamemodes");
                }
              }}
              className="section-link"
            >
              View all modes &amp; kits
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Mode Filter Bar (full Gamemodes page only) */}
        {standalone && (
          <div
            role="tablist"
            aria-label="Filter Balanced 4.0 gamemodes"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-[var(--page-accent)] bg-lift text-white"
                      : "border-line-light bg-black text-muted hover:border-white/50 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <PixelRule className="mt-6 mb-8" />

        <div
          className={`grid items-stretch gap-5 ${
            visibleModes.length === 1
              ? "max-w-xl grid-cols-1"
              : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleModes.map((mode) => (
            <ModeCard key={mode.id} mode={mode} />
          ))}
        </div>

        {/* Full 4.0 Duels Kit Roster + Custom Arcade Minigames */}
        {(showDuelsKits || showArcadeGames) && (
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {showDuelsKits && (
              <div
                className={`border border-[#20202a] border-l-2 border-l-[#add4f7] bg-black p-5 sm:p-6 ${
                  showArcadeGames ? "lg:col-span-5" : "lg:col-span-12"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#add4f7]">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>New &amp; Classic Duels Kits</span>
                  </div>
                  <code className="border border-line bg-[#060609] px-2 py-0.5 font-mono text-[0.68rem] text-muted">
                    /duel &lt;player&gt;
                  </code>
                </div>
                <p className="mt-2.5 text-[0.84rem] leading-relaxed text-muted">
                  1v1, 2v2, and party duels with spectator &amp; party support
                  across classic and new 4.0 kits.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {DUEL_KITS.map((kit) => (
                    <span
                      key={kit}
                      className="border border-line-light bg-[#040406] px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {kit}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {showArcadeGames && (
              <div
                className={`border border-[#20202a] border-l-2 border-l-[#f2cd9a] bg-black p-5 sm:p-6 ${
                  showDuelsKits ? "lg:col-span-7" : "lg:col-span-12"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#f2cd9a]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Custom Arcade Minigames</span>
                  </div>
                  <code className="border border-line bg-[#060609] px-2 py-0.5 font-mono text-[0.68rem] text-muted">
                    /arcade
                  </code>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {ARCADE_MINIGAMES.map((game) => (
                    <div
                      key={game.id}
                      className="border border-line bg-[#040406] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-sm font-bold text-white">
                          {game.name}
                        </h4>
                        <span
                          className="font-hud text-[0.58rem] uppercase tracking-wider"
                          style={{ color: COLORS[game.tone] }}
                        >
                          {game.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {game.description}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[0.76rem] text-muted">
                  + rotating seasonal party games and weekend arcade events.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
