import { useMotionSettings } from "./MotionSettings";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../motion";

export default function MotionScene({ name, children }) {
  const { motion, reduced } = useMotionSettings();
  const scope = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          all: "(min-width: 0px)",
          fine: "(hover: hover) and (pointer: fine)",
        },
        ({ conditions }) => {
          const select = gsap.utils.selector(scope);
          const cleanups = [];

          const arrive = (target, from) =>
            gsap.from(target, {
              ...(reduced ? { opacity: 0.7 } : from),
              duration: reduced ? 0.16 : 1,
              ease: reduced ? "power2.out" : "none",
              clearProps: "transform,opacity,clipPath",
              scrollTrigger: {
                trigger: Array.isArray(target) ? target[0] : target,
                start: "clamp(top 84%)",
                ...(reduced
                  ? {}
                  : {
                      end: "clamp(top 48%)",
                      scrub: 0.25,
                      fastScrollEnd: true,
                    }),
                once: true,
              },
            });

          if (name === "news") {
            select("article").forEach((card) => {
              arrive(card, { opacity: 0.65, clipPath: "inset(0 0 14% 0)" });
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
            const entrances = [
              { x: -20, rotation: -12, opacity: 0.4 },
              { rotationY: -35, scale: 0.9, opacity: 0.5 },
              { y: 22, scale: 0.94, opacity: 0.5 },
              { y: 26, rotation: 8, opacity: 0.4 },
            ];
            select("[data-mode-art]").forEach((art, index) =>
              arrive(art, entrances[index]),
            );
          }
          if (name === "reasons") {
            select("[data-reason-art]").forEach((art) =>
              arrive(art, { x: -18, rotation: -9, opacity: 0.55 }),
            );
          }
          if (name === "standards") {
            arrive(select("aside"), { rotationY: -5, x: 24, opacity: 0.5 });
            select("article").forEach((card) =>
              arrive(card.querySelector("svg"), {
                scale: 0.85,
                rotation: -9,
                opacity: 0.5,
              }),
            );
          }
          if (name === "join") {
            select("[data-step-node]").forEach((node) => {
              arrive(node, { scale: 0.85, rotation: -9, opacity: 0.6 });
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
                    start: "clamp(top 84%)",
                    end: "clamp(top 45%)",
                    scrub: 0.25,
                  },
                },
              );
          }
          if (name === "footer")
            arrive(select("[data-footer-brand]"), {
              y: 18,
              rotationX: 8,
              opacity: 0.5,
            });

          const headline = select("h2")[0];
          const headingEntrances = {
            news: { clipPath: "inset(0 0 100% 0)", opacity: 0.7 },
            modes: { clipPath: "inset(0 100% 0 0)" },
            reasons: { opacity: 0.6, y: 8 },
            standards: { opacity: 0.6 },
            join: { clipPath: "inset(100% 0 0 0)", opacity: 0.7 },
          };
          if (headline && headingEntrances[name])
            arrive(headline, headingEntrances[name]);
          return () => cleanups.forEach((cleanup) => cleanup());
        },
        scope,
      );
      return () => media.revert();
    },
    { scope, dependencies: [name, motion], revertOnUpdate: true },
  );

  return (
    <div ref={scope} data-motion-scene={name}>
      {children}
    </div>
  );
}
