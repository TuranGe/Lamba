# Lamba

A one-page site for an adaptive lighting concept. A pendant lamp hangs from the top of the page: point at something and it swings its light there, while everything outside the beam blurs.

[How it works](https://turange.vercel.app/projects/lamba)

![The lamp turned to a button](docs/button.webp)

## What it does

- Sways gently while nothing happens, then locks on to the button, card or link you reach for.
- Follows keyboard focus as well as the mouse.
- Skips the sway for visitors who prefer reduced motion.
- Carries a full company page: services, team, testimonials and contact. The company is called Fener, and its texts are in Turkish.

![The light resting on a service card](docs/card.webp)

## Run it

```bash
git clone https://github.com/TuranGe/Lamba.git
cd Lamba
npm install
npm run dev
```

It opens at `http://localhost:5173` and needs Node.js 18 or later. `npm run build` writes static files to `build/`, which any host can serve.

Made with [SvelteKit](https://svelte.dev) and Svelte 5 in plain JavaScript, [Vite](https://vitejs.dev), and the Bricolage Grotesque and Inter fonts.

## How it works

**`lamp-state.svelte.js`** exports a shared `lamp` object. Its `angle` field is updated every frame — either by a sine wave while idle, or by an exponential ease toward a target while locked on. The `bulbX` / `bulbY` getters derive the bulb's actual on-screen position from that angle.
- **`use-lamp-target.js`** is added to any element as `use:lampTarget`. On `mouseenter`/`focus` it measures the element's center and calls `lamp.lockOnto(x, y)`; on `mouseleave`/`blur` it calls `lamp.release()`, handing control back to the idle sway.
- **`LightVeil.svelte`** builds a `conic-gradient` mask from the lamp's current angle and bulb position, and applies it to a page-covering blur layer — the angular slice the lamp faces stays transparent, so that area alone reads sharp. It also positions a `screen`-blended warm glow at the same point.
- **`PendantLamp.svelte`** rotates the cord, shade, and bulb together around a single `transform-origin: top center`, so it behaves like a real pendulum.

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

## Make it yours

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
