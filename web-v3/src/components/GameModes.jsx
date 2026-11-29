import { useMotionSettings } from "./MotionSettings";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "../motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import gamemodesEmblem from "../assets/gamemodes-emblem.png";
import { GAME_MODES } from "../data/guild";
import { ModeSprite, PixelRule } from "./PixelSprites";

const COLORS = {
  blue: "#add4f7",
  gold: "#f2cd9a",
  green: "#a6dfba",
  violet: "#c5a9ff",
};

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
            ffa: { y: -10, rotation: -4, scale: 1.14 },
            crystal: { y: -9, rotation: 10, scale: 1.16 },
          };
          const gesture = gsap
            .timeline({
              paused: true,
              defaults: { duration: 0.4, ease: "power3.out" },
            })
            .to(sprite, reactions[mode.id])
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
          <span
            className="text-[0.68rem] font-semibold"
            style={{ color: COLORS[mode.tone] }}
          >
            {mode.category}
          </span>
          <h3 className="font-display mt-2 text-xl font-bold leading-snug text-white">
            {mode.name}
          </h3>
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
          <h3 className="font-display mb-4 text-lg font-bold text-white">
            {mode.name}
          </h3>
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

export default function GameModes() {
  return (
    <section
      id="modes"
      aria-labelledby="modes-heading"
      className="bg-ground py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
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
                Game modes
              </h2>
              <p className="mt-2 text-sm text-muted">
                Four focused arenas built for clean hit registration and fast
                rematches.
              </p>
            </div>
          </div>
          <a href="#how-to-join" className="section-link">
            Join an arena
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <PixelRule className="mt-6 mb-8" />
        <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GAME_MODES.map((mode) => (
            <ModeCard key={mode.id} mode={mode} />
          ))}
        </div>
      </div>
    </section>
  );
}
