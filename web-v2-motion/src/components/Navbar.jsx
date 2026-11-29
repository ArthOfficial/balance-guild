import { useMotionSettings } from "./MotionSettings";
import { gsap, useGSAP } from "../motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Lock, Menu, X } from "lucide-react";
import { DISCORD_URL, NAV_LINKS } from "../data/guild";
import { DiscordMark, GuildTreeSprite } from "./PixelSprites";

const SECTIONS = [
  { id: "hero", label: "Top" },
  { id: "announcements", label: "News" },
  { id: "modes", label: "Modes" },
  { id: "why-play", label: "Why us" },
  { id: "how-to-join", label: "Join" },
];

export default function Navbar() {
  const { reduced } = useMotionSettings();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const trigger = useRef(null);
  const progress = useRef(null);
  useGSAP(() => {
    gsap.fromTo(
      progress.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      },
    );
  });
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
    <header className="guild-nav sticky top-0 z-40 border-b border-line bg-black/95">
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
              key={item.href}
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
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduced ? "instant" : "smooth",
              })
            }
            className="icon-button nav-back-top"
            data-hidden={active === "hero"}
            tabIndex={active === "hero" ? -1 : 0}
            aria-hidden={active === "hero"}
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-discord hidden min-h-10 items-center gap-2 px-3.5 text-xs font-semibold lg:inline-flex"
          >
            <DiscordMark className="h-4 w-4" />
            Discord
          </a>
          <a
            href="/panel"
            aria-label="Staff Panel"
            className="nav-staff inline-flex min-h-10 items-center gap-2 border border-line-light px-3 text-xs font-semibold"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Staff Panel</span>
          </a>
          <button
            ref={trigger}
            type="button"
            onClick={() => setOpen(!open)}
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
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="mobile-navigation md:hidden"
        hidden={!open}
      >
        <div className="grid grid-cols-3 gap-2 border-t border-line p-4">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="nav-link flex min-h-11 justify-center border border-line"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
