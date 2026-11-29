import { useMotionSettings } from "./MotionSettings";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import violetBtnHighlight from "../assets/buttons/violet-button-highlight.png";
import violetBtn from "../assets/buttons/violet-button.png";
import whiteBtnHighlight from "../assets/buttons/white-button-highlight.png";
import whiteBtn from "../assets/buttons/white-button.png";
import whyPlayEmblem from "../assets/why-play-emblem.png";
import communityIcon from "../assets/reasons/community.png";
import customFeaturesIcon from "../assets/reasons/custom-features.png";
import eventsIcon from "../assets/reasons/events.png";
import fairPlayIcon from "../assets/reasons/fair-play.png";
import lagFreeIcon from "../assets/reasons/lag-free.png";
import moderationIcon from "../assets/reasons/moderation.png";
import uptimeIcon from "../assets/reasons/uptime.png";

const REASONS = [
  {
    image: lagFreeIcon,
    title: "Lag-Free Performance",
    description:
      "Powerful servers ensure smooth gameplay even with high player counts",
  },
  {
    image: uptimeIcon,
    title: "24/7 Uptime",
    description: "Our servers run around the clock so you can play anytime",
  },
  {
    image: moderationIcon,
    title: "Active Moderation",
    description: "Dedicated staff team keeping the community safe and friendly",
  },
  {
    image: eventsIcon,
    title: "Regular Events",
    description: "Weekly events and tournaments with amazing prizes",
  },
  {
    image: fairPlayIcon,
    title: "Fair Gameplay",
    description: "Strict anti-cheat and balanced kits for everyone",
  },
  {
    image: communityIcon,
    title: "Active Community",
    description:
      "Join players across the guild forum, polls, and Discord community",
  },
  {
    image: customFeaturesIcon,
    title: "Custom Features",
    description:
      "Purpose-built practice queues and kit editors you will not find elsewhere",
  },
];

export default function WhyPlay({ theme = "white" }) {
  const { reduced } = useMotionSettings();
  const rail = useRef(null);
  const drag = useRef(null);
  const { contextSafe } = useGSAP({ scope: rail });

  const goTo = contextSafe((requestedLeft, duration = 0.75) => {
    const element = rail.current;
    const left = gsap.utils.clamp(
      0,
      element.scrollWidth - element.clientWidth,
      requestedLeft,
    );
    gsap.killTweensOf(element);
    element.style.scrollSnapType = "none";
    const restoreSnap = () => element.style.removeProperty("scroll-snap-type");
    gsap.to(element, {
      scrollLeft: left,
      duration: reduced ? 0 : duration,
      ease: "power3.out",
      onComplete: restoreSnap,
      onInterrupt: restoreSnap,
    });
  });
  const cardStep = () => {
    const element = rail.current;
    return (
      element.querySelector("article").offsetWidth +
      parseFloat(getComputedStyle(element).columnGap)
    );
  };
  const move = (direction) =>
    goTo(rail.current.scrollLeft + direction * cardStep());
  const stopScroll = () => gsap.killTweensOf(rail.current);
  const startDrag = (event) => {
    stopScroll();
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      left: rail.current.scrollLeft,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
      active: false,
    };
  };
  const moveDrag = (event) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const distance = event.clientX - current.x;
    if (!current.active && Math.abs(distance) < 6) return;
    const element = rail.current;
    if (!current.active) {
      current.active = true;
      element.setPointerCapture(event.pointerId);
      element.dataset.dragging = "true";
      element.style.scrollSnapType = "none";
    }
    event.preventDefault();
    const now = performance.now();
    current.velocity =
      (event.clientX - current.lastX) / Math.max(16, now - current.lastTime);
    current.lastX = event.clientX;
    current.lastTime = now;
    element.scrollLeft = current.left - distance;
  };
  const finishDrag = (event) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    const element = rail.current;
    delete element.dataset.dragging;
    if (!current.active) return;
    if (element.hasPointerCapture(event.pointerId))
      element.releasePointerCapture(event.pointerId);
    const velocity =
      performance.now() - current.lastTime > 100
        ? 0
        : gsap.utils.clamp(-1.8, 1.8, current.velocity);
    const step = cardStep();
    const destination =
      Math.round((element.scrollLeft - velocity * 160) / step) * step;
    goTo(destination, 0.65);
  };
  const cancelDrag = (event) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete rail.current.dataset.dragging;
    rail.current.style.removeProperty("scroll-snap-type");
  };
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const isPurple = theme === "purple";
  useEffect(() => {
    const element = rail.current;
    const update = () => {
      setAtStart(element.scrollLeft < 5);
      setAtEnd(
        element.scrollLeft + element.clientWidth >= element.scrollWidth - 5,
      );
    };
    const resize = new ResizeObserver(update);
    resize.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <section
      id="why-play"
      aria-labelledby="why-play-heading"
      className="bg-ground py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={whyPlayEmblem}
              alt=""
              className="pixel-art hidden h-12 w-12 object-contain sm:block"
            />
            <div>
              <h2
                id="why-play-heading"
                className="font-display text-xl font-bold leading-tight text-white sm:text-3xl"
              >
                Why Play on Balance Guild?
              </h2>
              <p className="mt-3 text-sm text-muted">
                Experience the difference with our competitive Minecraft server
              </p>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              className="icon-button"
              disabled={atStart}
              onClick={() => move(-1)}
              aria-label="Previous features"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="icon-button"
              disabled={atEnd}
              onClick={() => move(1)}
              aria-label="Next features"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          ref={rail}
          data-lenis-prevent
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={cancelDrag}
          onLostPointerCapture={cancelDrag}
          onWheel={stopScroll}
          onKeyDown={stopScroll}
          className="reason-rail mt-9 flex gap-5 overflow-x-auto py-3"
          tabIndex={0}
          role="region"
          aria-label="Server features. Drag, swipe, or use the previous and next buttons."
        >
          {REASONS.map(({ image, title, description }) => (
            <article
              key={title}
              className="reason-card pixel-box font-mc-five flex w-[17.5rem] shrink-0 flex-col gap-3 p-5"
              style={{
                "--box-bg": "url(" + (isPurple ? violetBtn : whiteBtn) + ")",
                "--box-bg-hover":
                  "url(" +
                  (isPurple ? violetBtnHighlight : whiteBtnHighlight) +
                  ")",
                "--feature-surface": isPurple ? "#14101e" : "#0d141e",
              }}
            >
              <div data-reason-art>
                <img
                  src={image}
                  alt=""
                  className="pixel-art reason-art h-14 w-14 object-contain"
                />
              </div>
              <h3 className="mt-2 text-[13px] leading-relaxed text-white">
                {title}
              </h3>
              <p className="text-[11.5px] leading-relaxed text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
