# Balance Guild Web V2 motion copy

This is the separate animated copy of `../web-v2`.

## Run

Install and run with the existing Node.js and pnpm executables.

```powershell
pnpm install --store-dir F:/NARCOSTUFF-LAPTOP/pnpm-store
pnpm dev
```

The homepage runs at http://127.0.0.1:4192/. Its API and existing public/staff pages proxy to the Balance Guild backend at port 4188. Start the backend from the repository root with `$env:PORT='4188'` followed by `node server/local.mjs`.

`pnpm build` produces the standalone homepage in `dist/`.

## Motion

GSAP and @gsap/react own the timelines, scoped cleanup, responsive behavior, and scroll triggers. The full-motion hero assembles its pixel lettering, adds scenery depth, and crossfades the scene selected by the visitor. The four mode sprites have individual pointer reactions. Announcements use an in-card details transition with Escape handling and focus restoration. The feature rail supports touch, keyboard, and interruptible arrow controls. The joining sequence draws its path as it enters view.

A visible control switches between full and reduced motion. The initial setting follows the browser preference unless the visitor has saved a choice. The explicit preview query `?motion=full` or `?motion=reduced` selects a mode for that visit. Ambient pixels pause when the hero is offscreen or the tab is hidden.

Use the production build, desktop and mobile preview, and keyboard paths when checking changes. The Impeccable frame captures sample CSS transitions. GSAP timelines also need real-time interaction checks because those captures do not scrub the JavaScript clock.
