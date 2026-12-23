# genesisguatemala.org

The website of Project Genesis (Proyecto Génesis), San Andrés Itzapa, Guatemala. Bilingual, static, built with Astro for Cloudflare Pages.

- [design.md](design.md): design system. Read it before changing a page.
- [docs/phase1-discovery.md](docs/phase1-discovery.md): audit of the old site, sitemap, donation research and open questions.

## Run it

Needs Node 22 or later.

```sh
npm install
npm run dev         # http://localhost:4321/en/
npm run build       # into dist/
npm run check       # links, language pairs, alt text, deductibility claims
npm run typecheck
```

## Draft and public builds

Builds are **drafts** by default: they show "To confirm before launch" boxes and tell search engines not to index the site. At launch, set the build variable `PUBLIC_DRAFT=false`. That hides the boxes, hides donation options that have no payment link, allows indexing and creates the sitemap.

Hiding a box does not make the page complete. Go through the `pending:` lists first.

## Change the text

Each page has one file per language in `src/content/`:

- `home/`, `giving/`: the home and donate pages
- `programs/`: the four programs
- `pages/`: everything else

Change both languages together. When a fact in a `pending:` list is confirmed, add it to the text and delete the line.

Menu labels are in `src/lib/ui.ts`, page addresses in `src/lib/routes.ts`, and payment links in `src/lib/site.ts`.

## Cloudflare Pages

- Build command `npm run build`, output `dist`, Node 22.
- `functions/index.js` sends `/` to Spanish or English by browser language.
- `public/_redirects` maps the old Squarespace addresses.
