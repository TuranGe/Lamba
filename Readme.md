# Fener

An interactive landing/company site for an "adaptive workspace lighting" concept, built with SvelteKit 5 and plain JavaScript.

A pendant lamp hangs from the top of the page. While idle, it sways gently side to side. When the cursor (or keyboard focus) lands on a button, card, or link, the lamp locks onto that direction and turns its light there. The rest of the page — anything outside the beam — blurs, so the effect genuinely reads as "light that follows your focus."

> **Note:** the site's copy (headings, nav, testimonials, etc.) is written in Turkish. Only this README has been translated to English.

## Features

- **Physics-driven lamp** — a small `requestAnimationFrame` simulation: a sine-wave sway while idle, and an exponential ease into a target angle once locked on.
- **Focus-following light** — a `conic-gradient` mask is recalculated every frame from the lamp's current angle and bulb position, and applied to a `backdrop-filter: blur` layer covering the page. The angular slice the lamp is pointing at stays transparent (sharp); everything else blurs.
- **Keyboard accessible** — the lamp responds to `focus`/`blur`, not just mouse `hover`, so keyboard users get the same behavior.
- **Reduced-motion support** — with `prefers-reduced-motion: reduce`, the sway and easing are skipped and the lamp snaps straight to its target.
- **A full one-page company site** — Hero, Services, Team, Testimonials, and Contact sections.

## Tech stack

- [SvelteKit 5](https://kit.svelte.dev/) (runes API — `$state`, `$derived`)
- [Vite 6](https://vitejs.dev/)
- [`@sveltejs/adapter-static`](https://kit.svelte.dev/docs/adapter-static) — static output, deployable to any static host (GitHub Pages, Netlify, Vercel, etc.)
- Self-hosted `Bricolage Grotesque` and `Inter` fonts via [Fontsource](https://fontsource.org/)
- Plain JavaScript — no TypeScript

## Getting started

```bash
git clone <this-repo>
cd fener
npm install
npm run dev
```

Opens at `http://localhost:5173` by default.

```bash
npm run build    # static output to build/
npm run preview  # preview the production build locally
npm run check    # svelte-check for template/type issues
```

Requires Node.js 18 or later.

## Project structure

```
src/
├── app.html                     # SvelteKit HTML shell
├── app.css                      # color palette, typography, global styles
├── routes/
│   ├── +layout.svelte           # root layout, imports global CSS
│   └── +page.svelte             # nav + hero + services + team + testimonials + contact
└── lib/
    ├── lamp-state.svelte.js     # the lamp's runes-based physics/state engine
    ├── use-lamp-target.js       # `use:lampTarget` — locks the lamp on hover/focus
    └── components/
        ├── PendantLamp.svelte   # cord + shade + bulb, rotating around a fixed ceiling point
        └── LightVeil.svelte     # the blur mask + warm glow layer
```

## How it works

- **`lamp-state.svelte.js`** exports a shared `lamp` object. Its `angle` field is updated every frame — either by a sine wave while idle, or by an exponential ease toward a target while locked on. The `bulbX` / `bulbY` getters derive the bulb's actual on-screen position from that angle.
- **`use-lamp-target.js`** is added to any element as `use:lampTarget`. On `mouseenter`/`focus` it measures the element's center and calls `lamp.lockOnto(x, y)`; on `mouseleave`/`blur` it calls `lamp.release()`, handing control back to the idle sway.
- **`LightVeil.svelte`** builds a `conic-gradient` mask from the lamp's current angle and bulb position, and applies it to a page-covering blur layer — the angular slice the lamp faces stays transparent, so that area alone reads sharp. It also positions a `screen`-blended warm glow at the same point.
- **`PendantLamp.svelte`** rotates the cord, shade, and bulb together around a single `transform-origin: top center`, so it behaves like a real pendulum.

## Customization

Sway speed/amplitude, lock-on stiffness, and the maximum rotation angle live at the top of `lamp-state.svelte.js`:

```js
const IDLE_SPEED = 0.55;  // idle sway speed
const IDLE_SWING = 9;     // idle sway amplitude, in degrees
const LOCK_EASE = 7;      // how snappily it locks onto a target
const IDLE_EASE = 2.4;    // how snappily it settles back into the sway
const MAX_ANGLE = 36;     // hard clamp on how far the lamp can physically turn
```

The light cone's width and softness live at the top of `LightVeil.svelte`:

```js
const HALF_WIDTH = 24; // angular width of the fully-clear cone, in degrees
const FEATHER = 42;    // width of the soft falloff around it, in degrees
```

## Known limitations

- **The contact form is presentational only.** On submit, it shows a local "thank you" state but isn't wired to any email service or API. Wiring it up to something real (Resend, Formspree, your own API route, etc.) is left to you.
- **Team and testimonial content is fictional** and doesn't represent real people or companies.
- Because of `MAX_ANGLE`, the lamp may not fully lock onto targets near the very edge of the screen. That's intentional — it keeps the pendulum's rotation within a physically plausible range.