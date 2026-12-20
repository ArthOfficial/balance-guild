import { useState } from "react";
import { ArrowUpRight, Check, Copy, ShoppingBag } from "lucide-react";
import {
  DISCORD_URL,
  FOOTER_LINKS,
  SERVER_ADDRESS,
  SERVER_SINCE,
  YOUTUBE_URL,
} from "../data/guild";
import {
  DiscordMark,
  GuildTreeSprite,
  PixelRule,
  YouTubeMark,
} from "./PixelSprites";

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/gamemodes", label: "Gamemodes" },
  { href: "/store", label: "Cosmetics Store" },
  { href: "/rules", label: "Rules" },
  { href: "/staff", label: "Staff" },
];

export default function Footer({ onCopyIp, theme = "white", onNavigate }) {
  const [copied, setCopied] = useState(false);
  const isPurple = theme === "purple";

  const handleLink = (event, link) => {
    if (link.hardNav || !onNavigate || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    onNavigate(link.href);
  };

  const handleCopy = async () => {
    if (!onCopyIp) return;
    const ok = await onCopyIp();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <footer className="border-t border-line bg-black">
      <div
        data-footer-content
        className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10"
      >
        <div className="grid gap-10 py-14 lg:grid-cols-12">
          <div data-footer-brand className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center border border-[#252531] border-l-2 bg-black ${
                  isPurple ? "border-l-[#b794ff]" : "border-l-white"
                }`}
              >
                <GuildTreeSprite className="h-6 w-6" />
              </span>
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mc-five text-[14px] font-bold tracking-wide text-white">
                    Balance Guild
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[#252531] bg-black px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-mint">
                    <span className="h-1.5 w-1.5 bg-mint" aria-hidden="true" />
                    4.0 Live
                  </span>
                </div>
                <p className="text-xs text-muted">
                  Competitive Minecraft PvP Practice Network
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-[0.86rem] leading-relaxed text-muted">
              Balanced 4.0 — New &amp; Classic Duels, Custom Arcade, Guild Wars,
              FFA &amp; RTP, and zero-delay Crystal PvP. Cosmetics-only store,
              Est. {SERVER_SINCE}.
            </p>

            <div className="mt-5 flex max-w-xs items-center justify-between gap-3 border border-[#22222c] bg-[#040406] px-3.5 py-2.5">
              <div className="min-w-0">
                <span className="block font-hud text-[0.58rem] uppercase tracking-wider text-muted">
                  Java IP
                </span>
                <code
                  className={`font-pixel block truncate text-[0.88rem] ${
                    isPurple ? "text-[#d8c4ff]" : "text-white"
                  }`}
                >
                  {SERVER_ADDRESS}
                </code>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy server IP from footer"
                className={`inline-flex h-8 shrink-0 items-center gap-1.5 border px-2.5 text-xs font-semibold transition-colors ${
                  copied
                    ? "border-mint bg-mint text-[#07140c]"
                    : isPurple
                      ? "border-[#3a285c] bg-black text-[#d8c4ff] hover:border-[#b794ff]"
                      : "border-[#2c2c38] bg-black text-white hover:border-white"
                }`}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="font-hud text-[0.65rem] uppercase tracking-[0.14em] text-muted">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLink(event, item)}
                    className={`text-sm font-medium text-description transition-colors ${
                      isPurple ? "hover:text-[#d8c4ff]" : "hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="font-hud text-[0.65rem] uppercase tracking-[0.14em] text-muted">
              Network
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => handleLink(event, link)}
                    className={`text-sm font-medium text-description transition-colors ${
                      isPurple ? "hover:text-[#d8c4ff]" : "hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-hud text-[0.65rem] uppercase tracking-[0.14em] text-muted">
              Community
            </h3>
            <p className="mt-4 text-[0.84rem] leading-relaxed text-muted">
              Join announcements, Season 01 tournament signups, staff
              applications, and support tickets.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#727ef7]/50 bg-[#5865F2] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#4752C4]"
              >
                <DiscordMark className="h-4 w-4 text-white" />
                <span>Discord</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80"
                  aria-hidden="true"
                />
              </a>
              <a
                href="/store"
                onClick={(event) => handleLink(event, { href: "/store" })}
                className="inline-flex h-10 items-center gap-2 border border-mint/50 bg-[#050f09] px-3.5 text-xs font-semibold text-mint transition-colors hover:border-mint"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Store</span>
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 border border-line-light bg-black px-3.5 text-xs font-semibold text-description transition-colors hover:border-white hover:text-white"
              >
                <YouTubeMark className="h-3.5 w-3.5" />
                <span>YouTube</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-[0.72rem] text-muted">
              <span className="border border-line bg-[#040406] px-2 py-0.5">
                Java 1.21+
              </span>
              <span className="border border-line bg-[#040406] px-2 py-0.5">
                No Pay-to-Win
              </span>
              <span className="border border-line bg-[#040406] px-2 py-0.5">
                Est. {SERVER_SINCE}
              </span>
            </div>
          </div>
        </div>

        <PixelRule />

        <div className="flex flex-col justify-between gap-3 py-6 pb-16 text-xs text-muted sm:flex-row sm:items-center sm:pb-6 sm:pr-44 2xl:pr-0">
          <p>
            &copy; {new Date().getFullYear()} Balanced Guild 4.0 ·{" "}
            {SERVER_ADDRESS} · Est. {SERVER_SINCE}. Not affiliated with Mojang
            AB or Microsoft.
          </p>
          <p className="font-medium text-description">
            Duels · Custom Arcade · Guild Wars · FFA &amp; RTP · Crystal PvP
          </p>
        </div>
      </div>
    </footer>
  );
}
