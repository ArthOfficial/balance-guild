import { useEffect, useMemo, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "../motion";
import { useMotionSettings } from "./MotionSettings";
import { createScrollOptions } from "../scroll-options";
import { usePageIntro } from "./PageIntro";

function ScrollSync() {
  const lenis = useLenis(ScrollTrigger.update);
  const { ready } = usePageIntro();

  useEffect(() => {
    if (!lenis) return;
    if (ready) {
      lenis.start();
      ScrollTrigger.refresh();
    } else lenis.stop();
    if (import.meta.env.DEV)
      document.documentElement.dataset.scrollSmoothing =
        lenis.options.smoothWheel && !lenis.prefersReducedMotion
          ? "enabled"
          : "disabled";
  }, [lenis, ready]);

  useEffect(() => {
    if (!lenis) return;
    const interrupt = (event) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(event.key) &&
        !event.target.closest(
          "input, textarea, select, [contenteditable='true']",
        )
      )
        lenis.reset();
    };
    const visibility = () => {
      if (document.hidden) lenis.reset();
    };
    window.addEventListener("keydown", interrupt);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("keydown", interrupt);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  const { reduced } = useMotionSettings();
  const root = useRef(null);
  const options = useMemo(() => createScrollOptions(reduced), [reduced]);

  useEffect(() => {
    // Lenis and ScrollTrigger share GSAP's clock instead of running two RAF loops.
    const tick = (time) => root.current?.lenis?.raf(time * 1000);
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <ReactLenis root ref={root} autoRaf={false} options={options}>
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}
