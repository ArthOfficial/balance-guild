import { useMotionSettings } from "./MotionSettings";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "../motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Lock, Menu, ShoppingBag, X } from "lucide-react";
import { DISCORD_URL, NAV_LINKS, STORE_URL } from "../data/guild";
import { DiscordMark, GuildTreeSprite } from "./PixelSprites";

const SECTIONS = [
  { id: "hero", label: "Top" },
  { id: "announcements", label: "News" },
  { id: "modes", label: "Modes" },
  { id: "standards", label: "Status" },
  { id: "store", label: "Store" },
  { id: "guild-info", label: "Rules" },
  { id: "how-to-join", label: "Join" },
];

export default function Navbar() {
  const { motion, reduced } = useMotionSettings();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [hidden, setHidden] = useState(false);
  const header = useRef(null);
  const trigger = useRef(null);
  const progress = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        progress.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        },
      );
      const media = gsap.matchMedia();
      media.add(
        "(hover: hover) and (pointer: fine)",
        () => {
          if (reduced) return;
          const cleanups = [];
          header.current.querySelectorAll(".nav-action").forEach((action) => {
            const content = action.querySelector(".nav-action-content");
            const xTo = gsap.quickTo(content, "x", {
              duration: 0.35,
              ease: "power3.out",
            });
            const yTo = gsap.quickTo(content, "y", {
              duration: 0.35,
              ease: "power3.out",
            });
            const move = (event) => {
              const rect = action.getBoundingClientRect();
              xTo(((event.clientX - rect.left) / rect.width - 0.5) * 6);
              yTo(((event.clientY - rect.top) / rect.height - 0.5) * 4);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            action.addEventListener("pointermove", move);
            action.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              action.removeEventListener("pointermove", move);
              action.removeEventListener("pointerleave", leave);
            });
          });
          return () => cleanups.forEach((cleanup) => cleanup());
        },
        header,
      );
      return () => media.revert();
    },
    { scope: header, dependencies: [motion], revertOnUpdate: true },
  );

  useEffect(() => {
    let lastY = window.scrollY;
    let distance = 0;
    let direction = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      lastY = y;
      if (open || y < 64 || header.current?.querySelector(":focus-visible")) {
        distance = 0;
        setHidden(false);
        return;
      }
      const nextDirection = Math.sign(delta);
      if (nextDirection !== direction) distance = 0;
      direction = nextDirection;
      distance += delta;
      if (distance > 12) {
        setHidden(true);
        distance = 0;
      } else if (distance < -8) {
        setHidden(false);
        distance = 0;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [open]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <>
      <header
        ref={header}
        data-hidden={hidden}
        onFocusCapture={(event) => {
          if (event.target.matches(":focus-visible")) setHidden(false);
        }}
        className="guild-nav sticky top-0 z-40 border-b border-line bg-black/95"
      >
        <div ref={progress} className="reading-progress" aria-hidden="true" />
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
          <a
            href="#hero"
            className="nav-brand flex items-center gap-2.5 text-white"
            aria-label="Balance Guild home"
          >
            <GuildTreeSprite className="h-7 w-7" />
            <span className="font-mc-five text-[11px] sm:text-xs">
              Balance Guild
            </span>
          </a>
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={`${item.href}-${item.label}`}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (lenis)
                  lenis.scrollTo(0, { duration: 1.15, immediate: reduced });
                else
                  window.scrollTo({
                    top: 0,
                    behavior: reduced ? "instant" : "smooth",
                  });
              }}
              className="icon-button nav-back-top"
              data-hidden={active === "hero"}
              tabIndex={active === "hero" ? -1 : 0}
              aria-hidden={active === "hero"}
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <a
              href={STORE_URL}
              aria-label="Cosmetics Store"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-action hidden min-h-10 items-center gap-2 border border-mint/45 px-3 text-xs font-semibold text-mint hover:border-mint lg:inline-flex"
            >
              <span className="nav-action-content">
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="nav-action-label">Store</span>
              </span>
            </a>
            <a
              href={DISCORD_URL}
              aria-label="Discord"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-action nav-discord hidden min-h-10 items-center gap-2 px-3.5 text-xs font-semibold md:inline-flex"
            >
              <span className="nav-action-content">
                <DiscordMark className="h-4 w-4" />
                <span className="nav-action-label">Discord</span>
              </span>
            </a>
            <a
              href="/panel"
              aria-label="Staff Panel"
              className="nav-action nav-staff inline-flex min-h-10 items-center gap-2 border border-line-light px-3 text-xs font-semibold"
            >
              <span className="nav-action-content">
                <Lock className="h-3.5 w-3.5" />
                <span className="nav-action-label">Staff Panel</span>
              </span>
            </a>
            <button
              ref={trigger}
              type="button"
              onClick={() => {
                setHidden(false);
                setOpen(!open);
              }}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation" : "Open navigation"}
              className="icon-button nav-menu-trigger"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="mobile-navigation md:hidden"
          data-lenis-prevent
          hidden={!open}
          inert={!open}
        >
          <div className="grid grid-cols-3 gap-2 border-t border-line p-4">
            {NAV_LINKS.map((item) => (
              <a
                key={`${item.href}-${item.label}`}
                href={item.href}
                onClick={() => setOpen(false)}
                className="nav-link flex min-h-11 justify-center border border-line"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mx-4 mb-4 grid grid-cols-2 gap-2">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 border border-mint/50 bg-black text-sm font-semibold text-mint"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Store</span>
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-action nav-discord flex min-h-11 items-center justify-center text-sm font-semibold"
            >
              <span className="nav-action-content">
                <DiscordMark className="h-4 w-4" />
                <span className="nav-action-label">Discord</span>
              </span>
            </a>
          </div>
        </nav>
      </header>
      <nav
        className="section-dock"
        aria-label="Page sections"
        data-visible={active !== "hero"}
        inert={active === "hero"}
      >
        {SECTIONS.map(({ id, label }) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            className="nav-link"
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
