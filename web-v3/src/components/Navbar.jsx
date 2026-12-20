import { useMotionSettings } from "./MotionSettings";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "../motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Lock,
  Menu,
  ShoppingBag,
  X,
} from "lucide-react";
import { DISCORD_URL, MORE_NAV_LINKS, NAV_LINKS } from "../data/guild";
import { DiscordMark, GuildTreeSprite } from "./PixelSprites";

const SECTIONS = [
  { id: "hero", label: "Top" },
  { id: "announcements", label: "News" },
  { id: "modes", label: "Modes" },
  { id: "why-play", label: "Why us" },
  { id: "how-to-join", label: "Join" },
];

export default function Navbar({ currentPath = "/", onNavigate }) {
  const { motion, reduced } = useMotionSettings();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [hidden, setHidden] = useState(false);
  const header = useRef(null);
  const trigger = useRef(null);
  const moreRef = useRef(null);
  const progress = useRef(null);

  const isHome = currentPath === "/";
  const isMoreActive = MORE_NAV_LINKS.some(
    (item) => !item.external && item.href === currentPath,
  );

  const handleLinkClick = (event, item) => {
    if (item.external || item.hardNav || !onNavigate) {
      setOpen(false);
      setMoreOpen(false);
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    setOpen(false);
    setMoreOpen(false);
    onNavigate(item.href);
  };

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
            if (!content) return;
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
    { scope: header, dependencies: [motion, currentPath], revertOnUpdate: true },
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
      if (
        open ||
        moreOpen ||
        y < 64 ||
        header.current?.querySelector(":focus-visible")
      ) {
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
  }, [open, moreOpen]);

  useEffect(() => {
    if (!isHome) {
      setActive("page");
      return;
    }
    setActive("hero");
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
  }, [isHome]);

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === "Escape") {
        if (moreOpen) setMoreOpen(false);
        if (open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }
    };
    const onOutside = (event) => {
      if (moreOpen && moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("keydown", onEscape);
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("mousedown", onOutside);
    };
  }, [open, moreOpen]);

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.0, immediate: reduced });
    else
      window.scrollTo({
        top: 0,
        behavior: reduced ? "instant" : "smooth",
      });
  };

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
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-10">
          <a
            href="/"
            onClick={(event) => {
              if (isHome) {
                event.preventDefault();
                scrollToTop();
              } else {
                handleLinkClick(event, { href: "/" });
              }
            }}
            className="nav-brand flex items-center gap-2.5 justify-self-start text-white"
            aria-label="Balance Guild home"
          >
            <GuildTreeSprite className="h-7 w-7" />
            <span className="font-mc-five text-[11px] sm:text-xs">
              Balance Guild
            </span>
          </a>

          {/* Centered Navigation: Home · Gamemodes · Status · Rules · More ▾ */}
          <nav
            className="hidden items-center justify-center gap-1 justify-self-center md:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleLinkClick(event, item)}
                aria-current={currentPath === item.href ? "page" : undefined}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}

            {/* More Dropdown */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                aria-current={isMoreActive ? "page" : undefined}
                className="nav-link gap-1"
              >
                <span>More</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  aria-label="More pages"
                  style={{ transformOrigin: "top left" }}
                  className="absolute left-0 top-full mt-2 w-60 border border-line-light bg-black/98 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.85)] backdrop-blur-md"
                >
                  {MORE_NAV_LINKS.map((item) => {
                    const isCurrent =
                      !item.external && currentPath === item.href;
                    return (
                      <a
                        key={item.label}
                        role="menuitem"
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={(event) => handleLinkClick(event, item)}
                        className={`flex items-start justify-between gap-2 px-3 py-2.5 text-left transition-colors ${
                          isCurrent
                            ? "bg-lift text-white"
                            : "text-description hover:bg-[#101018] hover:text-white"
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted">
                            {item.desc}
                          </span>
                        </span>
                        {item.external ? (
                          <ArrowUpRight
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted"
                            aria-hidden="true"
                          />
                        ) : null}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions: Back-to-Top + Store Button + Discord + Staff Panel */}
          <div className="flex items-center justify-end gap-2 justify-self-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="icon-button nav-back-top"
              data-hidden={isHome && active === "hero"}
              tabIndex={isHome && active === "hero" ? -1 : 0}
              aria-hidden={isHome && active === "hero"}
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>

            <a
              href="/store"
              onClick={(event) => handleLinkClick(event, { href: "/store" })}
              aria-label="Store"
              aria-current={currentPath === "/store" ? "page" : undefined}
              className="nav-action hidden min-h-10 items-center gap-1.5 border border-mint/55 bg-[#05110a] px-3 text-xs font-semibold text-mint hover:border-mint md:inline-flex"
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
              className="nav-action nav-discord hidden min-h-10 items-center gap-1.5 px-3 text-xs font-semibold md:inline-flex"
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
          <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleLinkClick(event, item)}
                aria-current={currentPath === item.href ? "page" : undefined}
                className="nav-link flex min-h-11 justify-center border border-line"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="border-t border-line px-4 pt-3 pb-4">
            <p className="font-hud mb-2 text-[0.6rem] uppercase tracking-[0.14em] text-muted">
              More
            </p>
            <div className="grid grid-cols-2 gap-2">
              {MORE_NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={(event) => handleLinkClick(event, item)}
                  className="nav-link flex min-h-10 justify-center gap-1 border border-line text-xs"
                >
                  <span>{item.label}</span>
                  {item.external ? (
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  ) : null}
                </a>
              ))}
            </div>
          </div>

          <div className="mx-4 mb-4 grid grid-cols-2 gap-2">
            <a
              href="/store"
              onClick={(event) => handleLinkClick(event, { href: "/store" })}
              className="flex min-h-11 items-center justify-center gap-2 border border-mint/55 bg-[#05110a] text-sm font-semibold text-mint"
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

      {isHome && (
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
      )}
    </>
  );
}
