import { useMotionSettings } from "./MotionSettings";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../motion";

export default function PixelAtmosphere() {
  const { motion, reduced } = useMotionSettings();
  const scope = useRef(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 0px)",
        () => {
          if (reduced) return;
          const pixels = scope.current.children;
          const drift = gsap.timeline({ paused: true });
          Array.from(pixels).forEach((pixel, index) => {
            drift.fromTo(
              pixel,
              { y: 18, opacity: 0 },
              {
                y: -55 - index * 3,
                opacity: 0.25 + (index % 3) * 0.08,
                duration: 5 + (index % 4),
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              },
              index * 0.17,
            );
          });
          let visible = false;
          const update = () => drift.paused(!visible || document.hidden);
          ScrollTrigger.create({
            trigger: scope.current.closest("section"),
            start: "top bottom",
            end: "bottom top",
            onToggle: (trigger) => {
              visible = trigger.isActive;
              update();
            },
          });
          document.addEventListener("visibilitychange", update);
          return () => document.removeEventListener("visibilitychange", update);
        },
        scope,
      );
      return () => media.revert();
    },
    { scope, dependencies: [motion], revertOnUpdate: true },
  );
  return (
    <div
      ref={scope}
      className="pixel-atmosphere pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: 14 }, (_, index) => (
        <i
          key={index}
          style={{
            left: ((index * 37 + 9) % 94) + "%",
            top: ((index * 23 + 18) % 82) + "%",
            background: ["#c5a9ff", "#add4f7", "#a6dfba"][index % 3],
          }}
        />
      ))}
    </div>
  );
}
