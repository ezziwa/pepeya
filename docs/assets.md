# Image sources and crops

All photography on the site is derived from the assets the client supplied (the Canva section
mockups and the company-profile slides shared over WhatsApp). Nothing was downloaded from a
stock library.

## Crop map

The profile slides are 1260 × 709 px (a few are 1280 × 720). Each slide has a photographic panel
beside a type panel. The crops below isolate the photography.

| Output | Source file | Crop box (left, top, right, bottom) |
| --- | --- | --- |
| `hero-lodge.jpg` | `images/WhatsApp Image 2026-12-05 at 2.34.34 PM (3).jpeg` | 694, 0, 1260, 709 |
| `who-hostess.jpg` | `images/WhatsApp Image 2026-12-05 at 2.34.35 PM.jpeg` | 696, 0, 1260, 709 |
| `division-events.jpg` | `images/WhatsApp Image 2026-12-05 at 2.34.36 PM.jpeg` | 0, 0, 694, 709 |
| `division-experiences.jpg` | `images/WhatsApp Image 2026-12-05 at 2.34.36 PM (1).jpeg` | 552, 0, 1260, 709 |
| `division-lifestyle.jpg` | `images/WhatsApp Image 2026-12-05 at 2.34.36 PM (2).jpeg` | 608, 0, 1260, 709 |
| `division-creative.jpg` | `images/WhatsApp Image 2026-12-05 at 2.34.36 PM (3).jpeg` | 680, 95, 1185, 600 |
| `landscape-dusk.jpg` | `resources/pepeya hero section1.JPG` | 1030, 0, 1860, 760 |
| `texture-1.jpg` | `src/assets/images/division-events.jpg` (from the Events slide) | 120, 300, 560, 700 (duotone) |
| `texture-2.jpg` | `resources/pepeya pics section4.JPG` | 750, 0, 1231, 454 (duotone) |
| `texture-3.jpg` | `resources/pepeya pics section4.JPG` | 1237, 0, 1849, 454 (duotone) |
| `division-community.jpg` | `resources/pepeya pics section4.JPG` | 1237, 0, 1849, 454 (warm grade) |

Run `python scripts/extract-images.py` from the repository root to regenerate the photo crops.
Requires Pillow.

## Resolution

The photographic panels are only 500–710 px wide at source. That is enough for the cards and
side panels at their displayed sizes, but it is not enough for a full-width 1920 px hero. The
hero is therefore composed as a right-hand panel blended into the type area rather than a
full-bleed image. The closing CTA background is deliberately blurred.

If the client can supply the original Canva design, a PDF export, or the original photography,
replace `src/assets/images/*` with higher-resolution files — the layout does not need to change.

## Logo

`resources/logo.jpeg` is a gold logo on a black background. It was keyed to transparency and
cropped to the mark for the header, favicon and social card. A vector (SVG/AI) original should
be requested from the client for the cleanest possible result.

## Type

- **Satoshi** — Fontshare. Free for personal and commercial use; self-hosted woff2 in `public/fonts/`.
  https://www.fontshare.com/fonts/satoshi
- **Instrument Serif** — Google Fonts, SIL Open Font License 1.1.
  License text: `public/fonts/OFL-InstrumentSerif.txt`.

## Gallery

The gallery section is a masonry grid with a full-screen lightbox. Its photos live in
`src/assets/images/gallery/` (32 JPEGs) and are picked up automatically by the component via a
glob — add or remove files there, no code change needed. The original files the client supplied
stay in `images/Gallery/` and are git-ignored to avoid storing them twice.
