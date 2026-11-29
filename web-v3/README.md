# Balance Guild Web V3

Separate copy of ../web-v2-motion, made before the Lenis refinement. COPY_ORIGIN.json records the source commit and the 69 files verified during copying. V2 remains available at port 4192.

## Run

Install with pnpm install --store-dir F:/NARCOSTUFF-LAPTOP/pnpm-store, then run pnpm dev.

V3 runs at http://127.0.0.1:4193/. Public pages, staff tools and the API proxy to the existing Balance Guild backend on port 4188. Start that backend from the repository root with PORT=4188 and node server/local.mjs.

pnpm build produces the homepage in dist/.

## Motion

Lenis 1.3.29 and GSAP share one ticker. Wheel input eases into place while the scenery and section reveals follow actual scroll position with short catch-up. Anchors and Back to top use the same engine. Keyboard navigation interrupts inertia; touch scrolling and nested scrollers remain native. Mode artwork reacts to pointer and keyboard focus, and supported browsers animate native details opening and closing.

The Full motion / Reduced motion button controls both GSAP effects and wheel interpolation. Initial preference follows the browser unless a choice was saved. ?motion=full and ?motion=reduced select a mode for that visit. Lenis also honors the operating system's reduced-motion setting. Changing the preference preserves open content and the selected background scene.

## Verify

Run the production build and check desktop, tablet and mobile layouts. Exercise wheel input, keyboard interruption, anchor navigation, back-to-top, announcement panel scrolling, feature-rail dragging, and repeated motion-preference changes. Impeccable CSS frame captures measure the conventional border and chevron feedback. They omit the intrinsic-size pseudo-element disclosure transition and do not scrub the Lenis or GSAP JavaScript clocks. Live browser checks verify functional behavior; intermediate disclosure paint and real-device frame pacing remain unverified.
