# ARC — AI Landing Page

A fully animated, dark-theme landing page for an AI product, built with:

- **React 19 + Vite** (JavaScript, no TypeScript)
- **Tailwind CSS v4**
- **Framer Motion** for animation + drag
- Custom **canvas ASCII-portrait** effect (particles assemble into a face on scroll)

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## What's inside

- `src/components/Hero.jsx` — headline, CTA, and the ASCII portrait
- `src/components/AsciiPortrait.jsx` — canvas effect: an abstract "head" silhouette
  is sampled into a character grid, then animates from scattered positions into
  place the first time it scrolls into view (IntersectionObserver + requestAnimationFrame)
- `src/components/FloatingCards.jsx` — draggable widget playground (compute usage,
  benchmark leaderboard, live agent task card, sticky-note style labels, a
  live-ticking system status panel) using Framer Motion's drag
- `src/components/Features.jsx` — 3-column feature grid
- `src/components/Pricing.jsx` — 3-tier pricing cards
- `src/components/Footer.jsx`
- `src/index.css` — the whole design system (colors, fonts) as Tailwind v4
  @theme tokens — change colors/fonts here in one place

## Customizing

- Swap the product name "ARC" in Navbar.jsx and Footer.jsx
- Edit copy directly in Hero.jsx, Features.jsx, Pricing.jsx
- Colors live in src/index.css under @theme — change --color-accent /
  --color-accent-2 to re-theme the whole site instantly
- The ASCII portrait shape is drawn with canvas paths in buildParticles()
  inside AsciiPortrait.jsx — no external image needed, it's fully vector-generated
