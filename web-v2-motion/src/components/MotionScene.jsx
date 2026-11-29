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
          wide: "(min-width: 768px)",
        },
        () => {
          const root = scope.current;
          const select = gsap.utils.selector(root);

          const arrive = (target, from, duration = 0.75, delay = 0) =>
            gsap.from(target, {
              ...(reduced ? { opacity: 0.7 } : from),
              duration: reduced ? 0.16 : duration,
              delay: reduced ? 0 : delay,
              ease: "power4.out",
              clearProps: "transform,opacity,clipPath",
              scrollTrigger: {
                trigger: Array.isArray(target) ? target[0] : target,
                start: "top 92%",
                once: true,
              },
            });

          if (name === "news") {
            select("article").forEach((card, index) => {
              arrive(
                card,
                { opacity: 0.65, clipPath: "inset(0 0 14% 0)" },
                0.85,
                [0, 0.05, 0.12][index],
              );
              const image = card.querySelector(".announcement-image img");
              if (!reduced && image)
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
                      scrub: 0.65,
                    },
                  },
                );
            });
          }
          if (name === "modes") {
            const entrances = [
              { x: -20, rotation: -18, opacity: 0.4 },
              { rotationY: -65, scale: 0.85, opacity: 0.5 },
              { y: 22, scale: 0.9, opacity: 0.5 },
              { y: 26, rotation: 12, opacity: 0.4 },
            ];
            select("[data-mode-art]").forEach((art, index) =>
              arrive(art, entrances[index], 0.7, [0.04, 0.12, 0, 0.08][index]),
            );
          }
          if (name === "reasons") {
            select("[data-reason-art]").forEach((art) =>
              arrive(art, { x: -18, rotation: -9, opacity: 0.55 }, 0.65),
            );
          }
          if (name === "standards") {
            arrive(
              select("aside"),
              { rotationY: -7, x: 24, opacity: 0.5 },
              0.85,
            );
            select("article").forEach((card, index) =>
              arrive(
                card.querySelector("svg"),
                { scale: 0.8, rotation: -12, opacity: 0.5 },
                0.45,
                index * 0.035,
              ),
            );
          }
          if (name === "join") {
            select("[data-step-node]").forEach((node, index) => {
              arrive(
                node,
                { scale: 0.8, rotation: -12, opacity: 0.6 },
                0.5,
                index * 0.045,
              );
              ScrollTrigger.create({
                trigger: node,
                start: "top 72%",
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
                    start: "top 85%",
                    end: "bottom 45%",
                    scrub: 0.4,
                  },
                },
              );
          }
          if (name === "footer")
            arrive(
              select("[data-footer-brand]"),
              { y: 18, rotationX: 8, opacity: 0.5 },
              0.8,
            );
          const headline = select("h2")[0];
          if (headline && !reduced) {
            const headingEntrances = {
              news: { clipPath: "inset(0 0 100% 0)", opacity: 0.7 },
              modes: { clipPath: "inset(0 100% 0 0)" },
              reasons: { opacity: 0.6, y: 8 },
              standards: { opacity: 0.6 },
              join: { clipPath: "inset(100% 0 0 0)", opacity: 0.7 },
            };
            if (headingEntrances[name])
              arrive(headline, headingEntrances[name], 0.7);
          }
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
