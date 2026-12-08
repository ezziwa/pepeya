# PEPEYA — website

A single-page Astro site for **PEPEYA Events Limited**, built from the client’s Canva section
designs and photography extracted from the company profile. The design is recreated in real HTML
and CSS — the mockup JPGs are references, not page assets — with responsive layouts, accessible
interactions and a Web3Forms-powered contact dialog.

- Production: `https://pepeyaevents.com`
- Contact: `info@pepeyaevents.com` · `bookings@pepeyaevents.com` · `+256 704 196 300` · `+256 731 613 194`

## Stack

- Astro 7 (static output, no UI framework)
- Hand-written CSS with design tokens; Satoshi + Instrument Serif, self-hosted
- A few kilobytes of vanilla TypeScript for the menu, scroll reveals, back-to-top and contact dialog
- `<dialog>` for the mobile menu and contact form (native focus handling)
- Web3Forms for enquiries, with a `mailto:` fallback if the key is ever removed

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # preview the production build
npm run check      # Astro + TypeScript diagnostics
```

Node 22.23.4 or newer is required (see `package.json`).

## Contact form (Web3Forms)

The form is already configured. It posts JSON to `https://api.web3forms.com/submit` with the
access key from `src/config.ts`, then shows an inline success state without leaving the page.

- `subject` is set from the CTA that opened the dialog (for example “Website enquiry — PEPEYA
  Experiences”). `from_name` is “PEPEYA Website”. The visitor’s `email` becomes the reply-to.
- `botcheck` is the honeypot. If it is filled, the submission is silently discarded.
- Both `info@pepeyaevents.com` and `bookings@pepeyaevents.com` are shown in the contact section,
  footer, mobile menu and dialog. Email links are obfuscated (character-code data decoded on
  click) so the literal addresses do not appear in the HTML source.
- Set the primary key's recipient to `info@pepeyaevents.com` in the Web3Forms dashboard. To send
  “Bookings / reservations” enquiries to `bookings@pepeyaevents.com` instead, create a second
  Web3Forms key and set `PUBLIC_WEB3FORMS_KEY_BOOKINGS`; the form routes automatically.
- If a localhost test is rejected by CORS or bot protection, test on the deployed domain. The
  production origin is approved by Web3Forms; change the website URL in the Web3Forms dashboard if
  the domain changes.
- The access key is public by design — it is visible in the page and only permits submissions to
  the PEPEYA inbox. It cannot be used to read submissions. To rotate it, edit `src/config.ts` or
  set `PUBLIC_WEB3FORMS_KEY` in `.env` and in the Cloudflare build environment; rotate it if it is
  ever abused.
- If the key is emptied, submitting falls back to a pre-filled email to the address in
  `src/config.ts`.

Web3Forms handles spam filtering and storage; there is no form server to maintain. Keep the
Web3Forms mention in the privacy policy aligned with whichever provider is live.

## Deploy to Cloudflare Workers

The site is static. `wrangler.jsonc` deploys `dist/` as Workers static assets with a 404 page —
no adapter or server runtime is needed.

```bash
npm run build
npx wrangler login
npx wrangler deploy
```

Or connect the repository to **Workers Builds** in the Cloudflare dashboard:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Environment variable | `PUBLIC_WEB3FORMS_KEY` (optional override) |

Then add the custom domain under **Workers → pepeya → Settings → Domains & Routes**. Add
`pepeyaevents.com` and redirect `www` to the apex (or add both as custom domains). The
`public/_headers` file sets security and immutable cache headers on Cloudflare.

### GitHub Pages (fallback)

GitHub Pages works, but the project currently assumes a root deployment. If you use a project
page such as `username.github.io/pepeya`, set `site` and `base` in `astro.config.mjs`, prefix
internal links accordingly, and deploy `dist/` with the official `withastro/action` workflow.
Custom-domain Pages deployments do not need the `base` change.

## Editing content

| What | Where |
| --- | --- |
| Emails (`info@` / `bookings@`), phones, WhatsApp, founder, Web3Forms keys | `src/config.ts` |
| Navigation | `src/config.ts` (`nav`) |
| Six focus areas | `src/data/focus.ts` |
| Four divisions | `src/data/divisions.ts` |
| Five-step approach | `src/data/approach.ts` |
| “Why PEPEYA” points | `src/data/reasons.ts` |
| Images | `src/assets/images/` (imported through `astro:assets`) |
| Privacy / terms copy | `src/pages/privacy.astro`, `src/pages/terms.astro` |

The contact details are intentionally centralised. Update the phone numbers there if the client
confirms a different set — the mockup shows a third number (`+256 763 724 125`) that is not
currently displayed.

## Project structure

```text
src/
  assets/images/      cropped, graded photography
  components/         Header, Hero, WhoWeAre, VisionMission, FocusGrid, ImageBand,
                      Structure, Approach, WhyPepeya, Gallery, WorkWithUs, Contact,
                      Footer, ContactModal, EmailLink, BackToTop
  data/               typed content for the repeated sections
  lib/                email obfuscation helpers
  layouts/            BaseLayout.astro (metadata, fonts, header/footer, modal)
  pages/              index, privacy, terms, 404, sitemap.xml
  scripts/main.ts     menu, dialog, form, reveals, back-to-top
  styles/             tokens + base layer, legal-page styles
public/               fonts, icons, OG image, robots, manifest, headers
scripts/              image extraction utility
docs/assets.md        crop map, image and font notes
wrangler.jsonc        Cloudflare Workers static-assets config
```

## Images

All photography is derived from the client’s company profile; `docs/assets.md` documents every
crop. The source panels are 500–710 px wide, which is why the hero is a blended side panel rather
than a full-bleed 1920 px image and why the closing CTA is intentionally blurred. If the client
supplies the original Canva file or real event photography, drop replacements into
`src/assets/images/` — the layout will pick them up.

Regenerate the crops (requires Pillow):

```bash
python scripts/extract-images.py
```

The logo was keyed from its black JPEG background for the header, favicon and social card. A
vector original would be an improvement.

The **Gallery** section is a masonry grid with a full-screen lightbox (prev/next, keyboard
arrows, Escape to close). Add or remove photos in `src/assets/images/gallery/`; the component
globs the folder and picks them up automatically. The source files live in `images/Gallery/`
and are git-ignored to avoid duplicating them in the repository.

## Preview

Desktop and mobile captures of the finished build are in `docs/preview/`:
[desktop hero](docs/preview/desktop-hero.jpg) · [full desktop page](docs/preview/desktop-full.jpg) ·
[mobile hero](docs/preview/mobile-hero.jpg) · [contact dialog](docs/preview/contact-dialog.jpg).

## Quality checks

- `npm run check` — 0 errors.
- axe-core (WCAG 2.1 A/AA) — 0 violations on desktop and mobile, including the open dialog.
- No horizontal overflow from 360 px to 1920 px; single `h1`; logical heading order.
- Keyboard: skip link, native dialog focus handling, visible focus, Escape to close,
  focus returned to the trigger.
- Reduced motion respected (`prefers-reduced-motion`).
- Production preview on throttled Fast 3G + 4× CPU: CLS 0, LCP ≈ 1.7 s mobile / 2.1 s desktop,
  ~320–345 KB initial transfer.

## Notes

- The site follows the mockups’ 01–06 numbering. The profile-only Vision/Mission and “Why PEPEYA”
  bands are unnumbered so the approved section order stays intact.
- The profile’s five-step process (Listen / Frame / Create / Deliver / Learn) replaces the
  mockup’s three-step section, as agreed.
- The mockup’s “Designed with Canva” footer credit was removed.
