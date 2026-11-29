import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ExternalLink,
  Megaphone,
  PlayCircle,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
import announcementHerald from "../assets/announcement-herald.png";
import customFeaturesIcon from "../assets/reasons/custom-features.png";
import eventsIcon from "../assets/reasons/events.png";
import lagFreeIcon from "../assets/reasons/lag-free.png";
import { ANNOUNCEMENT_POSTS } from "../data/guild";
import { PixelRule } from "./PixelSprites";

import StatusTag from "./StatusTag";

const TONE_CLASSES = {
  green: {
    borderAccent: "border-l-mint",
    text: "text-[#b8f0cb]",
    dot: "bg-mint",
    icon: Rocket,
    pixelIcon: eventsIcon,
    pulse: true,
  },
  blue: {
    borderAccent: "border-l-[#5ce1e6]",
    text: "text-[#9ff3f7]",
    dot: "bg-[#5ce1e6]",
    icon: Megaphone,
    pixelIcon: lagFreeIcon,
    pulse: false,
  },
  gold: {
    borderAccent: "border-l-gold-soft",
    text: "text-[#f7dab0]",
    dot: "bg-gold-soft",
    icon: Sparkles,
    pixelIcon: customFeaturesIcon,
    pulse: false,
  },
};

export default function Announcements() {
  const [expandedId, setExpandedId] = useState(null);
  const section = useRef(null);
  const lastTrigger = useRef(null);
  useEffect(() => {
    if (!expandedId) return;
    const panel = section.current.querySelector(
      '[data-announcement-panel="' + expandedId + '"]',
    );
    panel?.querySelector("button")?.focus({ preventScroll: true });
    const escape = (event) => {
      if (event.key === "Escape") {
        setExpandedId(null);
        lastTrigger.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [expandedId]);

  const toggleExpand = (id, event) => {
    if (expandedId === id) {
      setExpandedId(null);
      lastTrigger.current?.focus({ preventScroll: true });
    } else {
      lastTrigger.current = event.currentTarget;
      setExpandedId(id);
    }
  };

  const renderActionLink = (post, interactive = true) => {
    const tabIndex = interactive ? undefined : -1;
    if (post.videoUrl) {
      return (
        <a
          href={post.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabIndex}
          className="inline-flex h-8 items-center gap-1.5 border border-[#544125] bg-[#17120a] px-2.5 text-xs font-semibold text-gold-soft transition-colors hover:border-gold-soft"
        >
          <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Trailer</span>
          <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
        </a>
      );
    }

    return (
      <a
        href="/forum"
        tabIndex={tabIndex}
        className="inline-flex h-8 items-center gap-1.5 px-2 text-xs font-semibold text-[#9ff3f7] transition-colors hover:text-white"
      >
        <span>Read more</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    );
  };

  return (
    <section
      ref={section}
      id="announcements"
      aria-labelledby="announcements-heading"
      className="bg-ground py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex items-center gap-4">
            <span className="flex h-13 w-13 shrink-0 items-center justify-center border border-[#252531] border-l-2 border-l-[#5ce1e6] bg-black">
              <img
                src={announcementHerald}
                alt="Server announcements pixel emblem"
                className="pixel-art h-10 w-10 object-contain"
              />
            </span>
            <div>
              <h2
                id="announcements-heading"
                className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl"
              >
                Server announcements
              </h2>
              <p className="mt-1.5 text-[0.92rem] text-muted">
                BalancedGuild 4.0 launch notes, Ranked Season 01 resets, and
                update highlights.
              </p>
            </div>
          </div>

          <a
            href="/forum"
            className="inline-flex h-10 w-fit items-center border border-line-light bg-surface text-xs font-semibold text-ink transition-colors hover:border-[#5ce1e6] hover:bg-lift"
          >
            <span className="px-3.5">Open forum</span>
            <span className="flex h-full w-9 items-center justify-center border-l border-line-light text-[#5ce1e6]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <PixelRule className="mt-6 mb-8" />

        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {ANNOUNCEMENT_POSTS.map((post) => {
            const tone = TONE_CLASSES[post.tone] ?? TONE_CLASSES.blue;
            const Icon = tone.icon;
            const isExpanded = expandedId === post.id;

            return (
              <article
                key={post.id}
                className="aqua-half-border motion-surface group flex h-full flex-col"
              >
                <div className="relative flex h-full flex-col overflow-hidden bg-black p-3.5">
                  <button
                    type="button"
                    onClick={(event) => toggleExpand(post.id, event)}
                    aria-label={"Read " + post.title}
                    aria-expanded={isExpanded}
                    aria-controls={post.id + "-details"}
                    tabIndex={isExpanded ? -1 : undefined}
                    className="announcement-image block aspect-video w-full shrink-0 overflow-hidden border border-line bg-black"
                  >
                    <div className="announcement-art h-full w-full">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="announcement-open" aria-hidden="true">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusTag
                        label={post.category}
                        borderAccentClass={tone.borderAccent}
                        dotClass={tone.dot}
                        textClass={tone.text}
                        icon={Icon}
                        pulse={tone.pulse}
                      />

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <time>{post.date}</time>
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-2.5 border-y border-line py-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden border border-[#252531] bg-black">
                        <img
                          src="https://crafthead.net/helm/Arctic/40"
                          alt="Arctic"
                          width="32"
                          height="32"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = tone.pixelIcon;
                          }}
                          className="pixel-art h-full w-full object-cover"
                        />
                      </span>
                      <span className="text-[0.84rem] font-semibold text-ink">
                        {post.author}
                      </span>
                    </div>

                    <h3 className="font-display mt-3.5 text-[0.96rem] font-bold leading-snug text-white">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-[0.86rem] leading-relaxed text-muted">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
                      <button
                        type="button"
                        onClick={(event) => toggleExpand(post.id, event)}
                        aria-expanded={isExpanded}
                        aria-controls={post.id + "-details"}
                        tabIndex={isExpanded ? -1 : undefined}
                        className="inline-flex h-8 items-center gap-1.5 border border-line-light bg-black px-2.5 text-xs font-semibold text-white transition-colors hover:border-[#5ce1e6]"
                      >
                        <span>Details</span>
                        <ChevronDown
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>

                      {renderActionLink(post, !isExpanded)}
                    </div>
                  </div>

                  <div
                    id={post.id + "-details"}
                    data-announcement-panel={post.id}
                    aria-hidden={!isExpanded}
                    inert={!isExpanded}
                    className={`announcement-drawer absolute inset-0 z-10 flex flex-col justify-between bg-black p-4 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isExpanded ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <div className="flex min-h-0 flex-1 flex-col">
                      <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                        <StatusTag
                          label={post.category}
                          borderAccentClass={tone.borderAccent}
                          dotClass={tone.dot}
                          textClass={tone.text}
                          icon={Icon}
                          pulse={tone.pulse}
                        />
                        <button
                          type="button"
                          onClick={(event) => toggleExpand(post.id, event)}
                          tabIndex={isExpanded ? 0 : -1}
                          aria-label="Close announcement details"
                          className="inline-flex h-7 w-7 items-center justify-center border border-[#252531] bg-black text-muted transition-colors hover:border-[#5ce1e6] hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div
                        data-lenis-prevent
                        className="mt-3.5 min-h-0 flex-1 overflow-y-auto pr-1"
                      >
                        <h4 className="font-display text-[0.94rem] font-bold leading-snug text-white">
                          {post.title}
                        </h4>
                        <p className="mt-3 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-muted">
                          Update highlights
                        </p>
                        <ul className="mt-2.5 space-y-2.5 text-[0.81rem] leading-relaxed text-ink">
                          {post.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${tone.dot}`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
                      <button
                        type="button"
                        onClick={(event) => toggleExpand(post.id, event)}
                        tabIndex={isExpanded ? 0 : -1}
                        className="inline-flex h-8 items-center gap-1.5 border border-[#5ce1e6] bg-black px-2.5 text-xs font-semibold text-white transition-colors hover:bg-lift"
                      >
                        <span>Close</span>
                        <ChevronDown
                          className="h-3.5 w-3.5 rotate-180"
                          aria-hidden="true"
                        />
                      </button>

                      {renderActionLink(post, isExpanded)}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
