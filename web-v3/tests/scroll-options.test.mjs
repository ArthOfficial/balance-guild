import assert from "node:assert/strict";
import test from "node:test";
import Lenis from "lenis";
import { createScrollOptions } from "../src/scroll-options.js";

// Exercise Lenis's real scrollTo decision with the app's options. DOM output and
// RAF bookkeeping are replaced so the OS-preference regression runs in Node.
function scrollDecision(reduced, osReduced) {
  const options = createScrollOptions(reduced);
  const engine = Object.create(Lenis.prototype);
  engine.options = {
    respectReducedMotion: true,
    orientation: "vertical",
    ...options,
  };
  engine.reducedMotionMediaQuery = { matches: osReduced };
  engine.dimensions = { limit: { x: 0, y: 3000 } };
  engine.animatedScroll = 0;
  engine.targetScroll = 0;
  const calls = [];
  engine.animate = { fromTo: () => calls.push("animated") };
  engine.setScroll = () => calls.push("instant");
  engine.reset = engine.preventNextNativeScrollEvent = engine.emit = () => {};
  const previousRaf = globalThis.requestAnimationFrame;
  const previousElement = globalThis.Element;
  globalThis.requestAnimationFrame = () => 0;
  globalThis.Element = class {};
  try {
    engine.scrollTo(800, options.anchors);
  } finally {
    if (previousRaf) globalThis.requestAnimationFrame = previousRaf;
    else delete globalThis.requestAnimationFrame;
    if (previousElement) globalThis.Element = previousElement;
    else delete globalThis.Element;
  }
  return calls;
}

test("explicit Full motion animates even when the OS default is reduced", () => {
  assert.deepEqual(scrollDecision(false, true), ["animated"]);
});

test("Reduced motion still navigates immediately with either OS preference", () => {
  assert.deepEqual(scrollDecision(true, false), ["instant"]);
  assert.deepEqual(scrollDecision(true, true), ["instant"]);
});
