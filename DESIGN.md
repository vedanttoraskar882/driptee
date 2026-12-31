# driPtee Studio — Design System (`DESIGN.md`)

> Prepared for seamless visual refinement in **Google Stitch** and clean re-integration in **Antigravity**.
> All visual tokens live in [`src/design-system/tokens.css`](src/design-system/tokens.css) and [`src/index.css`](src/index.css) — UI components are decoupled from Shopify, cart state, validation, and Shiprocket logic.

---

## 1. Brand Identity & Aesthetic Direction

- **Brand Name:** driPtee Studio
- **Tagline:** *Made Just For You* · *Curated for your happy spaces.*
- **Personality:** Premium, artistic, contemporary Indian craftsmanship, colourful, expressive, warm, and personal.
- **Visual Direction:** Combines the serene editorial breathing room and photography focus of contemporary Indian lifestyle houses with driPtee's playful, retro-groovy brand palette and hand-drawn craft illustrations.

---

## 2. Official Brand Colour Palette

| Token | Name | Hex | Role |
| :--- | :--- | :---: | :--- |
| `--color-pink` | Brand Pink | `#ED1162` | Primary CTAs, announcement bar, active states, eyebrow labels, hero accents |
| `--color-pink-deep` | Deep Pink | `#C90D52` | Primary button hover |
| `--color-pink-soft` | Soft Pink | `#FDE7EF` | Icon badges, active mobile nav highlight |
| `--color-orange` | Brand Orange | `#EF4523` | Secondary hover accent, warnings, gifting badge |
| `--color-yellow` | Brand Yellow | `#FBAC18` | Playful highlights, active slide pill, pending notices |
| `--color-peach` | Brand Peach | `#FDD1B0` | Section backgrounds, marquee strip, gifting showcase |
| `--color-peach-tint` | Peach Tint | `#FFF7EF` | Trust strip band, checkout summary, editorial hero surfaces |
| `--color-cream` | Warm Off-White | `#FFFDF9` | Primary page background |
| `--color-cream-warm` | Warm Cream | `#FAF5EC` | Editorial section alternating background & image backs |
| `--color-charcoal` | Charcoal | `#1E1E1E` | Body copy, headings, dark buttons, footer |

---

## 3. Typography System

*Note: The `Fonts-` section in the supplied `Brand Colors & Fonts-2.pdf` was blank, so the following curated Google Fonts pairing is applied to harmonize with the custom retro-groovy `driPtee` wordmark:*

- **Display / Editorial Serif:** `Fraunces` (Optical Size, weights 400–700, italic supported)
  - Used for hero headlines, section titles, product names, editorial quotes, and story pillars.
  - Letter-spacing: `-0.02em` · Line-height: `1.04`–`1.15`.
- **Body / UI Sans:** `DM Sans` (weights 300–700)
  - Used for navigation, descriptions, prices, filters, form controls, buttons, and legal policies.
- **Fluid Scale Tokens:** `--text-hero`, `--text-4xl`, `--text-3xl`, `--text-2xl`, `--text-xl`, `--text-lg`, `--text-base`, `--text-sm`, `--text-xs`.

---

## 4. Spacing & Layout System

- **Max Container Width:** `--container-max: 1380px`
- **Narrow Reading Container:** `--container-narrow: 920px`
- **Horizontal Padding:** `--container-pad: clamp(1.1rem, 0.75rem + 1.8vw, 2.5rem)`
- **Section Rhythm:** `--space-section: clamp(3.75rem, 2.5rem + 4.5vw, 6.5rem)`
- **Sticky Header Height:** `76px` (`--header-height`) + `38px` announcement bar (`--announcement-height`)
- **Responsive Breakpoints:** Tailwind defaults (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`).

---

## 5. Components & Visual Treatments

- **Buttons (`.dt-btn`):** Pill-shaped (`9999px`), playful spring scale on press, slight lift on hover.
  - `.dt-btn-primary` — Brand Pink fill, crisp white text, soft pink shadow.
  - `.dt-btn-dark` — Charcoal fill, transitions to Brand Orange on hover.
  - `.dt-btn-outline` — Semi-translucent cream fill with charcoal border, pink hover.
  - `.dt-btn-outline-light` — Translucent glass outline for photography/pink bands.
- **Navigation (`src/components/layout/Header.tsx`):** Announcement bar + sticky centered sticker-logo header splitting 3 links left / 3 links right + animated shopping bag badge. Slide-in mobile drawer on `<1024px`.
- **Product Cards (`src/components/ui/ProductCard.tsx`):** `4:5` portrait crop, rounded `--radius-lg` (`1.4rem`), smooth dual-image crossfade + subtle scale zoom on hover, minimal pill badges (`New`, `Bestseller`, `Price Pending`), floating `Quick Add` pill button.
- **Empty Photo Boxes (`src/components/ui/PhotoPlaceholder.tsx`):** Styled dashed peach-and-cream frame clearly labeling missing photography. **No stock or AI filler imagery is ever substituted.**
- **Brand Graphics:** Official `main-logo.png`, transparent `logo-sticker.png`, repeating `craft-pattern-band.webp` above the footer, and 7 cropped pink line-art doodles (`IMG_6058–6064.PNG`).

---

## 6. Animation Principles (`src/components/motion/MotionPrimitives.tsx`)

All motion respects `prefers-reduced-motion` via Motion's `<MotionConfig reducedMotion="user">` and native media query guards inside GSAP contexts.

- **Page Transitions:** Subtle opacity + 12px vertical slide (`0.38s`, `[0.22, 1, 0.36, 1]`).
- **Hero Entrance:** Smooth crossfade + subtle scale settle on full-width lifestyle banners + clipped headline reveal.
- **Scroll Choreography:**
  - `ParallaxImage` — GSAP `ScrollTrigger` scrubbed parallax depth on editorial imagery.
  - `StaggerRevealGrid` — GSAP staggered reveal (`0.07s`) for collection & product grids.
  - `Reveal` — Motion `whileInView` fade-up for text & trust blocks.
- **Micro-Interactions:** Animated shopping bag badge pulse on add, smooth gallery image swap, floating line-art doodles with gentle Y/rotation breathing, continuous pause-on-hover marquee strip.

---

## 7. Architecture Map (For Safe Visual Redesign in Stitch)

| Layer | Folder | Safe to Restyle? |
| :--- | :--- | :--- |
| Tokens & Typography | `src/design-system/tokens.css`, `src/index.css` | Yes |
| Presentational UI | `src/components/ui/`, `src/components/layout/` | Yes |
| Page Layouts | `src/pages/` | Yes (keep hooks & handlers wired) |
| Motion Helpers | `src/components/motion/` | Yes |
| Source-of-Truth Data | `src/data/`, `src/config/brand.ts` | Do not alter facts/prices |
| Business Logic & APIs | `src/context/CartContext.tsx`, `src/services/`, `api/` | Do not rewrite when restyling |
