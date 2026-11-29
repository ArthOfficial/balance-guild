# Web V3 motion

Keep the source page's Minecraft pixel artwork, lettering, black canvas, and purple, sky, mint, and gold accents.

The hero is the focal sequence. Its lettering assembles over the scenery while the connection controls arrive with a shorter overlap. Scroll depth belongs to the scenery. The main navigation keeps stable labels and positions. The separate section dock indicates the current part of the page.

Supporting sections use distinct motion. News images pan inside their frames, mode sprites react according to their combat type, features move through a visitor-controlled rail, telemetry acknowledges refresh, and the joining path follows scroll progress.

GSAP work uses useGSAP scopes and reverts during cleanup, motion-setting changes, and responsive changes. Pointer reactions require a fine pointer with hover. Full motion uses transform and opacity for spatial effects, with confined text masks for the focal sequence. Background loops pause offscreen and while the document is hidden. Reduced motion keeps state changes legible through color and opacity. Controls remain in place as their icons respond.

The rounded blue Discord and Staff Panel actions share one pill style. The header retreats after 64 pixels of downward travel with a 12-pixel direction threshold and returns on upward scroll. The section dock sits outside the transformed header. Keyboard focus and the open mobile menu keep navigation visible.

Scroll reveals span from 84% to 48% of viewport height and finish once near the center, with clamped page bounds for the footer. Hover layers have separate transform ownership from scroll layers. Announcement artwork and mode stages are real buttons. The feature rail supports mouse dragging with bounded momentum, touch swiping, and keyboard scrolling.

V3 is a separate copy of V2 motion. Lenis interpolates mouse-wheel input with a 0.12 lerp on the existing GSAP ticker. ScrollTrigger updates from the same scroll state. The short 0.25–0.30-second scrub catch-up avoids stacking a second long delay onto Lenis. Touch and keyboard keep native input. Reduced motion disables wheel interpolation and makes anchor navigation immediate. Native overflow inside article details, the feature rail, and the mobile menu is excluded from page smoothing.

The hero remains the focal moment. Supporting refinement connects navigation and content: anchors and the back-to-top control use the same scroll engine, keyboard input interrupts pending inertia, mode artwork acknowledges focus as well as pointer entry, and mode details reveal their contents through a bounded 360ms disclosure. Browsers without intrinsic-size transitions retain native details behavior. Pointer targets remain stationary; no new ambient loops or custom cursor are added.
