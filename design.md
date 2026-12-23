# Design system: Project Genesis

Read this before changing any page. `src/styles/tokens.css` is the single source of truth for values; this file says what they are for.

Status: built by hand from this file with the `frontend-design` skill. **Not linted**: `hallmark` and `sloplint` exist only on Hakim's Mac.

## System

- **Idea:** the painted wall. The project's building in San Andrés Itzapa is painted sky blue, with stacked blocks in red, yellow, green, blue and orange and a boy carting in more. The site is that wall.
- **Scope:** public marketing site (page scope).
- **Shape:** square paint and square photos. Only controls are rounded.
- **Alignment:** left, always.
- **Signature:** the blocks (`Blocks.astro`). They appear in the home hero, on the footer, on the 404 page and as each program's mark. Nowhere else.
- **Program marks:** each program is one piece, defined in `src/lib/pieces.ts`. Education is yellow, nutrition red, health green, job training blue. Do not use those colours to mean anything else inside the program pages.

## Tokens

| Role | Token | Use |
|---|---|---|
| Page | `--paper` | Default background |
| Text | `--ink` | Text, footer background. From the logo's tree |
| Quiet text | `--muted` | Draft notes' border only, so far |
| Action | `--accent`, `--accent-strong` | Primary buttons and links. From the logo's lettering |
| Focus | `--focus` | Focus ring; white on dark paint (`.on-dark`) |
| Wall | `--wall`, `--wall-pale` | Hero; quiet bands |
| Paint | `--block-*` | Blocks, program colours; yellow is also the giving colour |

| Size | Token | For |
|---|---|---|
| 40 to 72px | `--text-h1` | Page title, and "Give $30 a month" |
| 30 to 44px | `--text-h2` | Section titles, footer motto |
| 24px | `--text-h3` | Headings in text, program tiles |
| 19 to 22px | `--text-lead` | One lead paragraph under a page title |
| 18px | `--text-body` | Body |
| 15px | `--text-small` | Notes. Minimum size on the site |

**Type:** Sansita 800 for headings, for its sign-painter shapes. Asap for everything else. Both are by Omnibus-Type in Argentina, cover Spanish, and are self-hosted in `public/fonts` with their licences.

## Controls

- Primary: `.button`. One per section. Secondary: `.button.secondary`.
- Labels say what happens: "Give $30 a month", not "Submit".
- 44px minimum target. Focus ring 3px, never faded in.

## States

There are no forms or data feeds yet. Any region that loads or sends data (contact form, newsletter, news) needs loading, empty, error and full states before it ships.

Donation options with no payment link show as pending in draft builds and are left out of public builds.

## Motion

One moment: the red piece drops into its gap in the home hero, one cell at a time. Nothing else moves by itself. A global `prefers-reduced-motion` rule turns all motion off.

## Page weight

Budget: 350 KB for a whole page on a phone, first visit. Measured 23 Dec 2026 on a 390px, 3x screen, scrolled to the end: home 344 KB, every other page type under 210 KB. `Photo.astro` sends 3x phones a smaller file on purpose.

## Content

- Never publish a number, quote, partner or promise without a source. Put it under `pending:` in the page's file; draft builds show it in a dashed box.
- Never say or suggest gifts are tax-deductible. `npm run check` fails the build if a page does.
- Spanish is written for families and partners in Guatemala, in *usted*. English is written for donors.
- Do not name children in photos or say a photo shows a current student. Most photos are from March 2016.

## Variants

None.

## Waivers on record

None. Add them here by gate number after the first `sloplint` run.

## Colours repeated outside tokens.css

Change these together:

- `public/logo.svg`: `--ink`, `--accent`
- `public/favicon.svg`: `--wall`, `--block-red`
