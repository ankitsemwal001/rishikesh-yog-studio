# Rishikesh Yog Studio — Marketing Website

Single-page, long-form marketing site for Rishikesh Yog Studio (Rishikesh, Uttarakhand),
built with React 18 + Vite + Framer Motion.

## Stack

- React 18 + Vite 5
- Framer Motion (scroll-triggered reveals, staggered lists, hover micro-interactions, hero load-in)
- Plain CSS Modules + CSS custom properties for the color theme (`src/theme.css`)
- Fully responsive down to 375px; honors `prefers-reduced-motion`
  (via `<MotionConfig reducedMotion="user">` plus a few explicit CSS guards)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Project structure

```
src/
  theme.css              # color tokens, typography, base styles, button styles
  data/business.js       # ALL client-editable content (business info, services, testimonials, images)
  lib/motion.js          # shared Framer Motion variants (fadeUp, stagger, viewport)
  components/
    Nav / Hero / About / Services / Schedule / Gallery / Testimonials / Contact
    CtaStrip / Footer    # one JSX + one CSS Module per section
    Img.jsx              # <img> with gradient fallback so the layout never breaks
    icons.jsx            # inline SVG icons (no icon dependency)
```

## ⚠️ Placeholder content — confirm with the client before launch

1. **Services list** (`src/data/business.js` → `SERVICES`): names, tags and
   descriptions are a draft. The client must confirm the final class names and
   pricing. Pricing is intentionally not included anywhere yet — add a `price`
   field to the service objects when confirmed.
2. **Images**: the client's real studio photos live in `public/assets/teacher/`
   (`4.jpg` is used for Acharya Sandeep ji in the About section; the rest fill
   the gallery). The gallery labels/alt text are generic placeholders — the
   client should rename them to match what each photo actually shows
   (`src/data/business.js` → `GALLERY`).
3. **Map** (`Contact.jsx`): a styled placeholder panel with a pin icon. An embedded
   live map requires a Google Maps API key — until one is provided, the panel
   links out to Google Maps search.
4. **Phone number**: `+91 90681 40605` is linked as `tel:` everywhere — confirm it's
   still current before launch.

## Re-theming

All colors live as custom properties in `src/theme.css` (`--color-primary`,
`--color-secondary`, etc.). Edit the `:root` block to re-theme the entire site.

## Facts baked in (from the client)

- Name: Rishikesh Yog Studio · 3rd Floor, Tiwari Complex, Tilak Road, Bankhandi,
  Palika Nagar, Rishikesh, Uttarakhand 249201
- Phone: +91 90681 40605 · Hours: daily, 8:30 AM – 6:30 PM
- Google rating: 4.8★ from 33 reviews
- Lead teacher: Acharya Sandeep ji (Sandeep Chauhan)
- Positioning: small, personal, drop-in studio (no ashram, no teacher-training,
  no accommodation)
- Testimonials are client-approved paraphrases (copyright-safe) — do not replace
  with direct Google review quotes.
