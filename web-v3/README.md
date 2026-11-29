# Balance Guild Web V3

Separate copy of ../web-v2-motion, made before the Lenis refinement. COPY_ORIGIN.json records the source commit and the 69 files verified during copying. V2 remains available at port 4192.

## Run

Install with pnpm install --store-dir F:/NARCOSTUFF-LAPTOP/pnpm-store, then run pnpm dev.

V3 runs at http://127.0.0.1:4193/. Public pages, staff tools and the API proxy to the existing Balance Guild backend on port 4188. Start that backend from the repository root with PORT=4188 and node server/local.mjs.

pnpm build produces the homepage in dist/.

## Motion

Lenis 1.3.29 and GSAP share one ticker. Wheel input eases into place while scenery follows scroll position. Content entrances play through at 60% of viewport height rather than scrubbing through a short distance near the bottom. Anchors and Back to top use the same engine. Keyboard navigation interrupts inertia; touch scrolling and nested scrollers remain native. Mode artwork reacts to pointer and keyboard focus; its details slide upward inside a stable card and close with Escape. Feature cards stay opaque while artwork enters as each card becomes visible. The entire footer enters together on arrival, without a separate brand reveal.

The Full motion / Reduced motion button controls both GSAP effects and wheel interpolation. Initial preference follows the browser unless a choice was saved. ?motion=full and ?motion=reduced select a mode for that visit. That resolved app preference is the single authority; a second Lenis OS check previously disabled scrolling animation even when Full motion was explicitly selected. Changing the preference preserves open content and the selected background scene.

The loading screen waits for critical image/font readiness, then opens its curtain and releases the hero entrance. It has a 2.6-second asset deadline and a Skip intro control. Reduced motion uses a short fade. The page is inert until entry completes, and keyboard entry restores focus into the main content. Development-only ?intro=hold and ?intro=skip support deterministic visual review and are ignored by production builds.

## Verify

Run pnpm test for the regression that exercises Lenis's actual scrollTo path under a reduced OS preference and the app's Full/Reduced motion settings. Run pnpm build and check desktop, tablet and mobile layouts. Exercise wheel input, keyboard interruption, anchors, back-to-top, announcement details, feature dragging, and repeated preference changes. Development builds expose scroll-smoothing state and reveal viewport checkpoints for browser inspection. Impeccable CSS captures measure the loading curtain and mode drawer; the JavaScript clock and real-device frame pacing require live verification.
