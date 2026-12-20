import { useMotionSettings } from "./MotionSettings";
import { gsap, useGSAP } from "../motion";
import { useEffect, useRef, useState } from "react";
import { usePageIntro } from "./PageIntro";
import { ArrowDown, Eye, EyeOff, ShoppingBag } from "lucide-react";
import cherryPeaks from "../assets/scenes/cherry-peaks.jpg";
import jungleRiver from "../assets/scenes/jungle-river.jpg";
import lushCave from "../assets/scenes/lush-cave.jpg";
import taigaOutpost from "../assets/scenes/taiga-outpost.jpg";
import { SERVER_ADDRESS } from "../data/guild";
import { PixelRule } from "./PixelSprites";
import CopyButton from "./CopyButton";
import PixelAtmosphere from "./PixelAtmosphere";

const SCENES = [
  { src: taigaOutpost, label: "Taiga Cliff Outpost" },
  { src: jungleRiver, label: "Jungle River Dusk" },
  { src: cherryPeaks, label: "Cherry Grove Peaks" },
  { src: lushCave, label: "Lush Cavern Shaft" },
];

export default function Hero({
  probe,
  onCopyIp,
  blackOverlay,
  onToggleOverlay,
  onNavigate,
}) {
  const { motion, reduced } = useMotionSettings();
  const { ready } = usePageIntro();
  const [scene, setScene] = useState(0);
  const hero = useRef(null);
  const entranceRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      entranceRef.current = null;
      const media = gsap.matchMedia();
      media.add(
        {
          all: "(min-width: 0px)",
          fine: "(hover: hover) and (pointer: fine)",
        },
        ({ conditions }) => {
          if (reduced) return;
          const select = gsap.utils.selector(hero);
          const entrance = gsap.timeline({
            paused: !ready,
            defaults: { ease: "power4.out" },
          });
          entranceRef.current = entrance;
          entrance.from(
            select(".hero-letter"),
            {
              yPercent: 110,
              rotationX: -38,
              opacity: 0,
              duration: 1.15,
              stagger: { amount: 0.34, from: "start" },
              clearProps: "all",
            },
            0,
          );
          entrance.from(
            select(".hero-rule"),
            { scaleX: 0.25, opacity: 0.4, duration: 0.9, clearProps: "all" },
            0.22,
          );
          entrance.from(
            select(".hero-title-group > p"),
            {
              y: 20,
              opacity: 0,
              duration: 0.9,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            0.35,
          );
          entrance.from(
            select(".hero-connect"),
            {
              y: 28,
              opacity: 0,
              duration: 0.85,
              clearProps: "transform,opacity",
            },
            0.5,
          );
          entrance.from(
            select(".hero-reveal-layer"),
            { scale: 1.12, duration: 1.8, clearProps: "transform" },
            0,
          );
          // Static review captures use the settled endpoint of the same intro.
          if (
            import.meta.env.DEV &&
            new URLSearchParams(location.search).get("intro") === "skip"
          )
            entrance.progress(1);
          gsap.to(select(".hero-landscape"), {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: hero.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.25,
            },
          });
          if (conditions.fine) {
            const layer = select(".hero-pointer-layer")[0];
            const xTo = gsap.quickTo(layer, "x", {
              duration: 0.85,
              ease: "power3.out",
            });
            const yTo = gsap.quickTo(layer, "y", {
              duration: 0.85,
              ease: "power3.out",
            });
            const move = (event) => {
              const rect = hero.current.getBoundingClientRect();
              xTo((event.clientX - rect.left - rect.width / 2) * -0.024);
              yTo((event.clientY - rect.top - rect.height / 2) * -0.024);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            hero.current.addEventListener("pointermove", move);
            hero.current.addEventListener("pointerleave", leave);
            return () => {
              hero.current?.removeEventListener("pointermove", move);
              hero.current?.removeEventListener("pointerleave", leave);
            };
          }
        },
        hero,
      );
      return () => {
        media.revert();
        entranceRef.current = null;
      };
    },
    { scope: hero, dependencies: [motion], revertOnUpdate: true },
  );

  useEffect(() => {
    if (ready) entranceRef.current?.play();
  }, [ready, motion]);

  const chooseScene = contextSafe((index) => {
    const images = hero.current.querySelectorAll(".hero-scene");
    images.forEach((image) =>
      gsap.set(image, { opacity: gsap.getProperty(image, "opacity") }),
    );
    gsap.to(images, {
      opacity: (position) => (position === index ? 1 : 0),
      duration: reduced ? 0.16 : 0.65,
      ease: "power2.out",
      overwrite: "auto",
    });
    if (!reduced)
      gsap.fromTo(
        images[index],
        { scale: 1.045 },
        { scale: 1, duration: 1.1, ease: "power3.out", overwrite: "auto" },
      );
    setScene(index);
  });

  return (
    <section
      ref={hero}
      id="hero"
      aria-labelledby="hero-title"
      className="hero-stage relative flex min-h-[calc(100svh-4.1rem)] flex-col justify-between overflow-hidden bg-black"
    >
      <div
        className="hero-landscape pointer-events-none absolute -inset-8"
        aria-hidden="true"
      >
        <div className="hero-reveal-layer absolute inset-0">
          <div className="hero-pointer-layer absolute inset-0">
            {SCENES.map((item, index) => (
              <img
                key={item.label}
                src={item.src}
                alt=""
                fetchPriority={index === 0 ? "high" : "auto"}
                className="hero-scene"
                data-active={scene === index}
              />
            ))}
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-black pointer-events-none absolute inset-0 bg-black"
        data-active={blackOverlay}
      />
      <PixelAtmosphere dense={blackOverlay} />
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pt-14 pb-16 text-center sm:px-8 lg:px-10">
        <div className="hero-title-group max-w-4xl">
          <h1
            aria-label="Balance Guild"
            id="hero-title"
            className="hero-title font-mc-five text-[clamp(2rem,6.1vw,4.5rem)] font-bold leading-[1.18] text-white"
          >
            {["Balance", "Guild"].map((word) => (
              <span className="hero-word" aria-hidden="true" key={word}>
                {[...word].map((letter, index) => (
                  <span className="hero-letter" key={index}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <PixelRule className="hero-rule mx-auto mt-6 max-w-xs" />
          <p className="mt-6 font-mc-five text-[clamp(0.78rem,1.7vw,1rem)] text-subtitle">
            Competitive Minecraft PvP Practice Network
          </p>
          <p className="mx-auto mt-4 max-w-[56ch] text-sm leading-relaxed text-muted sm:text-base">
            BalancedGuild 4.0 is live — Duels, Custom Arcade, Guild Wars, FFA
            &amp; RTP, and Crystal PvP built for 1.21+ Java with clean hit-reg
            and zero pay-to-win.
          </p>
        </div>
        <div className="hero-connect mt-9 w-full max-w-[31rem]">
          <div className="corner-brackets border border-line-light bg-black/90 p-4 text-left sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3 text-xs">
              <span className="text-muted">Java 1.21+ · Balanced 4.0</span>
              <span
                role="status"
                className={`inline-flex items-center gap-2 tabular-nums ${probe.state === "online" ? "text-mint" : "text-sky"}`}
              >
                <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
                {probe.label}
              </span>
            </div>
            <div className="hero-address-row mt-4 flex items-center justify-between gap-3">
              <code className="font-pixel min-w-0 break-all text-[0.95rem] text-white sm:text-lg">
                {SERVER_ADDRESS}
              </code>
              <CopyButton id="hero-copy" onCopyIp={onCopyIp} />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
            <a
              href="/gamemodes"
              onClick={(event) => {
                if (onNavigate && !event.metaKey && !event.ctrlKey) {
                  event.preventDefault();
                  onNavigate("/gamemodes");
                }
              }}
              className="inline-flex h-9 items-center gap-1.5 border border-line-light bg-black/85 px-3.5 font-semibold text-white transition-colors hover:border-white"
            >
              <span>Explore 4.0 Modes</span>
            </a>
            <a
              href="/status"
              onClick={(event) => {
                if (onNavigate && !event.metaKey && !event.ctrlKey) {
                  event.preventDefault();
                  onNavigate("/status");
                }
              }}
              className="inline-flex h-9 items-center gap-1.5 border border-line bg-black/80 px-3.5 font-medium text-description transition-colors hover:border-white hover:text-white"
            >
              <span>Server Status</span>
            </a>
            <a
              href="/store"
              onClick={(event) => {
                if (onNavigate && !event.metaKey && !event.ctrlKey) {
                  event.preventDefault();
                  onNavigate("/store");
                }
              }}
              className="inline-flex h-9 items-center gap-1.5 border border-mint/45 bg-black/85 px-3.5 font-semibold text-mint transition-colors hover:border-mint"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cosmetics Store</span>
            </a>
          </div>
        </div>
      </div>
      <div className="hero-controls relative mx-auto flex w-full max-w-6xl items-end justify-between gap-3 px-5 pb-8 sm:px-8 lg:px-10">
        <a
          href="#announcements"
          className="scroll-cue inline-flex min-h-11 items-center gap-3 text-xs text-muted"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
          <span>Explore the guild</span>
        </a>
        <div className="flex items-center gap-2">
          {!blackOverlay && (
            <div
              className="scene-picker flex items-center gap-1.5"
              role="group"
              aria-label="Choose background scene"
            >
              {SCENES.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => chooseScene(index)}
                  aria-label={`Show ${item.label}`}
                  aria-pressed={index === scene}
                  className="scene-dot"
                >
                  <span />
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={onToggleOverlay}
            aria-pressed={blackOverlay}
            aria-label={
              blackOverlay
                ? "Show background image"
                : "Enable pure black overlay"
            }
            className="icon-button"
          >
            {blackOverlay ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
