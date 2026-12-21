# Velvet Theory Films, v3 (final)

A pre-wedding film house. Documentary style, unposed, unforgettable.
Built from the brand palette and the v3 reference page (index.html).

## Run it
Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8002 --directory velvet-theory-films-v3

Then visit http://localhost:8002

## Structure
- `index.html`: all sections, in order: header, hero (video), origin strip, manifesto, scroll gallery, films, approach, highlights, kind words (video), invitation (video), footer, showreel modal
- `css/styles.css`: design system (tokens, type, buttons, motion, responsive, reduced-motion)
- `js/main.js`: smooth scroll, header states, reveal system, parallax, draggable rails, testimonial carousel, showreel modal, cursor ring, magnetic buttons
- `assets/fonts/fonts.css`: Bodoni Moda, Cormorant Garamond, Pinyon Script, Italiana, DM Sans

## Type system
- Bodoni Moda: display headlines, wordmark, names
- Cormorant Garamond italic: accent words and statements
- Pinyon Script: signatures and handwritten notes
- Italiana: seal and monogram
- DM Sans: labels, navigation, body

## Swap in your own media
Images and videos are currently placeholders (Unsplash and Mixkit, loaded from the web). To use your own:
1. Put files in `assets/img/` and `assets/video/`.
2. In `index.html`, change each `src`, `poster` or `<source>` URL to the local path.
   Image names used: hero-wide, cta-wide, g1–g5, still-1–4, h1, h2.
   Video names used: hero.mp4, love-notes.mp4, cta.mp4.

## Notes
- Pre-wedding only. The copy says so in the footer and FAQ.
- The invitation and footer links use mailto/tel placeholders. Connect your backend to the forms when ready.
