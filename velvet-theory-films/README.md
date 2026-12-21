# Velvet Theory Films — Website (Demo)

Premium **pre-wedding only** film & stills house. A house of **Soul Vision Studios**.
Built with the **IAWESOME DESIGN** skill (Awesome DESIGN.md collection —
Runway + OpenAI design languages) and the brand's Editorial Brand Book
tokens (oxblood / bone / brass · Bodoni Moda / Cormorant Garamond / DM Sans).

## Run it

```bash
# from this folder
python3 -m http.server 8000
# open http://localhost:8000
```

No build step. Plain HTML + CSS + JS.

## Page order (front → back)

1. **Hero** — background embedded video (autoplay/muted/loop) + Ken Burns
   still fallback, mixed-case headline, dual CTAs, folio foot
2. **Marquee** — Artistic · Luxury · Romantic · Confident · Graceful
3. **Scroll Gallery** — draggable strip, arrows, progress, lightbox
4. **Philosophy** — “Years from now…” split + stats
5. **Featured Stills** — dark collage, PREV/NEXT sets
6. **Highlights** — 3 film cards (arched centre), play → modal
7. **The Experience** — I. Observe · II. Direct softly · III. Edit honestly
   + What You Receive deliverables
8. **Kind Words** — torn-paper testimonial card, auto-rotating
9. **Featured In** — press wordmark strip
10. **FAQ** — accordion (incl. “Do you shoot weddings? No — pre-wedding only.”)
11. **Inquire** — oxblood manifesto + validated demo form
12. **Footer** — Eclipse 3-column pattern, seal, nav, socials, back-to-top

## Swap in your real assets

| What | Where |
|---|---|
| Hero background film | `index.html` → `.hero__video` `<source>` URLs (MP4). Poster + still fallback already wired. |
| Film modal video | `index.html` → `#modalVideo` `<source>` URLs (or replace with your YouTube/Vimeo embed). |
| Photos | `index.html` → Unsplash URLs (demo). Replace with your own frames. |
| Form backend | `app.js` → inquiry form handler (currently demo-only, no data leaves the browser). |
| Contact details | `index.html` → `.inquire__contact` + footer. |

## Design tokens

See [`DESIGN.md`](./DESIGN.md) — palette, type, texture, spacing, components.
