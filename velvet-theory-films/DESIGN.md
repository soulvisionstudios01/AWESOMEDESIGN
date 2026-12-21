# Velvet Theory Films — DESIGN.md

> Project design system for the Velvet Theory Films website.
> Built with the **IAWESOME DESIGN** skill (Awesome DESIGN.md collection):
> **Runway** (`design-md/runwayml/DESIGN.md`) for the cinematic full-bleed
> video hero, invisible UI, and tracked uppercase labels; **OpenAI**
> (`design-md/openai/DESIGN.md`) for the editorial library rhythm, pill
> controls, and hairline structure. Palette, type, and texture tokens are
> audited from the brand's own Editorial Brand Book (Reference Board).

## 1. Visual Theme & Atmosphere

A luxury editorial film house. The site reads like a film journal:
full-bleed photography and video ARE the interface (Runway principle);
the UI itself retreats — 1px hairlines, zero drop-shadows, uppercase
tracked labels as signposts. Warmth comes from the oxblood/bone/brass
world, never from decoration. Gold is an accent, never a background.

## 2. Color Palette & Roles

| Token | HEX | Role |
|---|---|---|
| Oxblood Velvet | `#40131D` | Primary — hero scrim, manifesto, signature fields, CTAs |
| Oxblood Light | `#602632` | Gradient partner, depth, hover |
| Archive Ink | `#171412` | Text, dark sections, footer |
| Porcelain Bone | `#F2EBDD` | Light ground, reversed type |
| Paper | `#E8DDCC` | Editorial panels, gallery ground |
| Antique Brass | `#B89A68` | Accent — eyebrows, rules, seals, italic words |
| Brass Deep | `#80643D` | Accent on light grounds |
| Muted Rose | `#A77C79` | Secondary, sparing emphasis |
| Moss | `#4F5142` | Art-house direction ground |
| Muted Text | `#786D63` | Captions, meta, footnotes |
| Hairline | `rgba(43,31,27,.18)` | 1px rules & borders |
| Hairline reversed | `rgba(242,235,221,.22)` | Rules on dark |

**Proportion law:** 60% light · 25% dark · 10% secondary · 5% accent.
Foil gradient (text & numerals only): `#80643D → #EFDDB9 → #B89A68`.

## 3. Typography Rules

| Role | Font | Notes |
|---|---|---|
| Display | **Bodoni Moda** 400–700 | Headlines, wordmark, numerals; uppercase, tight leading |
| Expressive | **Cormorant Garamond** 400–600 + italics | Statements, quotes, manifestos; italic lowercase words inside caps headlines |
| Support | **DM Sans** 300–600 | Body 15px/1.7, labels 10px tracked .2–.3em, nav |
| Arthouse | **Italiana** | Direction-C accents only |
| Signature | **Pinyon Script** | Testimonial sign-offs only |

**Rule:** one expressive serif + one functional sans. Mixed-case headlines
(Bodoni caps + Cormorant italic) are the signature lockup.

## 4. Texture & Spacing

- Brass radial glow: `radial-gradient(ellipse, rgba(184,154,104,.19), transparent 42%)`
- 115° sheen on dark fields; 145° surface lift on panels
- Dashed brass rings for seals/ornaments; film grain at 5–10%
- Glass topbar: `backdrop-filter: blur(14px)` on `rgba(242,235,221,.94)`
- Spacing lattice: 8 / 16 / 24 / 40 / 64 / 96 / 128 / 160px
- Sections 100px · wrap 1280px · cards gap 14–28px · base 8px

## 5. Component Stylings

- **Buttons:** pill (999px) for primary CTAs, rect (2px) for editorial;
  oxblood fill on light, bone fill on dark; outline variants with hairline.
- **Cards:** photographic — the image IS the card; 14px radius on film
  cards, arched (999px top) centre card; hover = slow scale + play dot.
- **Navigation:** fixed glass topbar; MENU button left, wordmark centre-left,
  tracked links + INQUIRE NOW pill right; full-screen oxblood overlay menu.
- **Hero:** full-viewport background video (autoplay, muted, loop) with
  oxblood scrim ramp, grain, mixed-case headline, dual CTAs, folio foot.
- **Gallery:** horizontal drag strip, scroll-snap, progress hairline,
  lightbox with captions.
- **Stills:** dark ink collage, scattered absolute frames, PREV/NEXT sets.
- **Testimonials:** torn-paper card (clip-path) over photo ground.
- **Footer:** Eclipse pattern — 3 columns, brass hairlines, oval seal,
  wordmark, nav + socials, folio bar.

## 6. Voice

Documentary-style · Unposed · Unforgettable. Words to own: observe,
recognise, honestly, softly, timeless. Words to avoid: spectacle,
trending, manufactured, posed.
