import { useMotionSettings } from "./MotionSettings";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../motion";
import { usePageIntro } from "./PageIntro";

export default function MotionScene({ name, children }) {
  const { motion, reduced } = useMotionSettings();
  const { ready } = usePageIntro();
  const scope = useRef(null);

  useGSAP(
    (_context, contextSafe) => {
      if (!ready) return;
      const media = gsap.matchMedia();
      media.add(
        {
          all: "(min-width: 0px)",
          fine: "(hover: hover) and (pointer: fine)",
        },
        ({ conditions }) => {
          const select = gsap.utils.selector(scope);
          const cleanups = [];

          const arrive = (target, from, options = {}) => {
            const elements = gsap.utils.toArray(target);
            if (!elements.length) return;
            const mark = (state) =>
              elements.forEach((element) => {
                element.dataset.revealState = state;
                if (import.meta.env.DEV && state !== "queued")
                  element.dataset[`${state}View`] = (
                    element.getBoundingClientRect().top / innerHeight
                  ).toFixed(3);
              });
            mark("queued");
            cleanups.push(() =>
              elements.forEach((element) => {
                delete element.dataset.revealState;
                delete element.dataset.playingView;
                delete element.dataset.completeView;
              }),
            );
            return gsap.from(elements, {
              ...(reduced ? { opacity: 0.65 } : from),
              duration: reduced ? 0.16 : (options.duration ?? 1.05),
              delay: reduced ? 0 : (options.delay ?? 0),
              ease: "power3.out",
              clearProps: "transform,opacity,clipPath",
              onStart: () => mark("playing"),
              onComplete: () => mark("complete"),
              scrollTrigger: {
                trigger: options.trigger ?? elements[0],
                start: `clamp(top ${options.start ?? "60%"})`,
                toggleActions: "play none none none",
                once: true,
                onLeave: (self) => self.animation?.progress(1),
              },
            });
          };

          if (name === "news") {
            select("article").forEach((card, index) => {
              arrive(
                card,
                { y: 56, opacity: 0.08, clipPath: "inset(0 0 8% 0)" },
                { delay: index * 0.08 },
              );
              const frame = card.querySelector(".announcement-image");
              const image = frame.querySelector("img");
              if (!reduced)
                gsap.fromTo(
                  image,
                  { yPercent: 6, scale: 1.1 },
                  {
                    yPercent: -6,
                    scale: 1.03,
                    ease: "none",
                    scrollTrigger: {
                      trigger: card,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 0.3,
                    },
                  },
                );
              if (!reduced && conditions.fine) {
                const artwork = frame.querySelector(".announcement-art");
                const xTo = gsap.quickTo(artwork, "x", {
                  duration: 0.6,
                  ease: "power3.out",
                });
                const yTo = gsap.quickTo(artwork, "y", {
                  duration: 0.6,
                  ease: "power3.out",
                });
                const scaleTo = gsap.quickTo(artwork, "scale", {
                  duration: 0.6,
                  ease: "power3.out",
                });
                const move = (event) => {
                  const rect = frame.getBoundingClientRect();
                  xTo(((event.clientX - rect.left) / rect.width - 0.5) * 8);
                  yTo(((event.clientY - rect.top) / rect.height - 0.5) * 6);
                };
                const enter = () => scaleTo(1.04);
                const leave = () => {
                  xTo(0);
                  yTo(0);
                  scaleTo(1);
                };
                frame.addEventListener("pointerenter", enter);
                frame.addEventListener("pointermove", move);
                frame.addEventListener("pointerleave", leave);
                cleanups.push(() => {
                  frame.removeEventListener("pointerenter", enter);
                  frame.removeEventListener("pointermove", move);
                  frame.removeEventListener("pointerleave", leave);
                });
              }
            });
          }
          if (name === "modes") {
            select(".mode-card").forEach((card, index) =>
              arrive(
                card,
                { y: 64, scale: 0.96, opacity: 0.06 },
                { delay: (index % 2) * 0.1 },
              ),
            );
          }
          if (name === "reasons") {
            // Observe the actual clipped card, including native horizontal scroll.
            // The surface and copy stay opaque; only its artwork makes an entrance.
            const observer = new IntersectionObserver(
              contextSafe((entries) => {
                entries.forEach(({ target, isIntersecting }) => {
                  if (!isIntersecting) return;
                  observer.unobserve(target);
                  const artwork = target.querySelector("[data-reason-art]");
                  gsap.fromTo(
                    artwork,
                    reduced
                      ? { opacity: 0.8 }
                      : { x: 20, rotation: -8, scale: 0.82 },
                    {
                      x: 0,
                      rotation: 0,
                      scale: 1,
                      opacity: 1,
                      duration: reduced ? 0.16 : 0.8,
                      ease: "power3.out",
                      clearProps: "transform,opacity",
                    },
                  );
                });
              }),
              { threshold: 0.35 },
            );
            select(".reason-card").forEach((card) => observer.observe(card));
            cleanups.push(() => observer.disconnect());
          }
          if (name === "standards") {
            arrive(
              select("aside"),
              { y: 52, scale: 0.97, opacity: 0.08 },
              { duration: 1.15 },
            );
            select("article").forEach((card) =>
              arrive(card, {
                x: -40,
                opacity: 0.08,
                clipPath: "inset(0 12% 0 0)",
              }),
            );
          }
          if (name === "join") {
            select("[data-step-node]").forEach((node, index) => {
              arrive(
                node,
                { scale: 0.65, rotation: -18, opacity: 0.05 },
                { delay: index * 0.08 },
              );
              ScrollTrigger.create({
                trigger: node,
                start: "top 55%",
                onEnter: () => node.setAttribute("data-reached", "true"),
                onLeaveBack: () => node.removeAttribute("data-reached"),
              });
            });
            if (!reduced)
              gsap.fromTo(
                select(".join-path"),
                { scaleX: 0 },
                {
                  scaleX: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: select(".join-track")[0],
                    start: "clamp(top 68%)",
                    end: "clamp(top 34%)",
                    scrub: 0.25,
                  },
                },
              );
          }
          if (name === "footer")
            arrive(
              select("[data-footer-content]"),
              { y: 24, opacity: 0.65 },
              { trigger: select("footer")[0], start: "92%", duration: 0.8 },
            );

          const headline = select("h2")[0];
          const headingEntrances = {
            news: { y: 28, clipPath: "inset(0 0 100% 0)", opacity: 0.1 },
            modes: { x: -24, clipPath: "inset(0 100% 0 0)", opacity: 0.1 },
            reasons: { opacity: 0.1, y: 28 },
            standards: { opacity: 0.1, x: -24 },
            join: { y: 28, clipPath: "inset(100% 0 0 0)", opacity: 0.1 },
          };
          if (headline && headingEntrances[name])
            arrive(headline, headingEntrances[name], {
              start: "72%",
              duration: 0.95,
            });
          return () => cleanups.forEach((cleanup) => cleanup());
        },
        scope,
      );
      return () => media.revert();
    },
    { scope, dependencies: [name, motion, ready], revertOnUpdate: true },
  );

  return (
    <div ref={scope} data-motion-scene={name}>
      {children}
    </div>
  );
}
