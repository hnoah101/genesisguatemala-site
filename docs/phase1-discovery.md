# genesisguatemala.org rebuild: Phase 1 discovery

Project Genesis (Proyecto Génesis), San Andrés Itzapa, Chimaltenango, Guatemala.
Status: **discovery only. Nothing is designed or built yet.** Audited 11 Dec 2026.

Confidence tags: **[Certain]** checked directly, **[Likely]** strong inference, **[Guessing]** filling a gap.

Files:
- `docs/content-inventory.csv`: every URL found, with keep / merge / cut decision
- `docs/_redirects.draft`: old-URL to new-URL map in Cloudflare Pages format

---

## 1. The constraint everything else follows

**Project Genesis has no US legal entity, so gifts are not tax-deductible** [Certain, confirmed by Hakim 11 Dec 2026]. Donations go into a US Stripe account set up as a sole proprietorship held personally by a volunteer, with no tax ID, and are passed on to the founder in Guatemala. The new site must not claim or imply deductibility anywhere, in either language.

This rules out Every.org (needs a US 501(c)(3), fiscal sponsor or equivalency determination) [Certain] and the Stripe nonprofit rate (needs tax-exempt documentation) [Certain]. Guatemala is not on Stripe's nonprofit country list [Certain], and I believe Stripe does not onboard Guatemalan organisations at all [Likely]. Two risks of the current arrangement: money received in a personal account may be reportable as the holder's income [Likely; check with an accountant], and donors giving to an individual's account need a clear explanation to trust it [Likely]. The long-term fix is a US fiscal sponsor or a US nonprofit; that decision is Hakim's. See sections 6 and 10.

---

## 2. Audit: what is wrong with the current site

Crawled 11 Dec 2026: 9 URLs in `sitemap.xml`, plus `/cart` and three linked 404s. Squarespace site created March 2024 (site ID timestamp) [Likely]; last sitemap change November 2024 [Certain].

### Broken or harmful now
1. **3 of 4 program cards on the home page lead to 404s**: `/programs/nutrition`, `/programs/healthcare`, `/programs/jobs` [Certain]. The Programs page shows only Education.
2. **Squarespace template content is live and indexed**: `/join` sells "$39/mo membership" business-coaching classes and `/beginners-guide` offers a "guide to business" PDF. Both are in the sitemap [Certain]. A donor who lands there will think the site is broken or a scam.
3. **The newsletter form is not connected.** On Donate, Contact and Cart, visitors see the editor warning "This newsletter signup form needs a storage option" [Certain]. Any sign-ups since then went nowhere [Likely].
4. **Donating leaves the site over plain `http://`** to `genesis.causevox.com` with no amounts, no monthly option and no tax information on our side [Certain]. There are also `projectgenesis.causevox.com` and `sponsorgenesis.causevox.com` (both blocked my crawler) and at least four GoFundMe pages under the name run by different volunteers since 2014 [Certain that they exist; Guessing which are still active]. Donors have no single trusted place to give.
5. **"Sponsor a child" has no way to sponsor.** The $30/mo and $365/yr cards say "Learn more" but are not links [Likely, from crawl markup].

### Weak but not broken
6. **Spanish is machine translation via Weglot JavaScript** [Certain]. There are no Spanish URLs, no `hreflang`, and `<html lang="en-US">`, so search engines never see the Spanish site and Guatemalan visitors get MT copy.
7. **The best program copy is hidden** on `/programs-1`, titled "Services 3", not in navigation but in the sitemap [Certain].
8. **Contradictions in sponsorship copy**: "Annual Sponsorship" vs "Annual Membership"; the annual sponsor gets a "video message" on one page and an "audio message" on another; typo "contribution.s." [Certain].
9. **No meta descriptions, default Squarespace favicon, empty Open Graph description** [Certain]. Shared links look generic.
10. **No trust content**: no registration number, no team beyond the founder, no annual report or use-of-funds, no tax-deductibility statement [Certain].
11. **Heavy page**: about 25 script files (Squarespace bundles, Typekit, reCAPTCHA, Weglot, parallax / "liquid" / "film grain" image effects) [Certain on count]. I could not run Lighthouse or WebPageTest from this environment, so weight and load time are unmeasured [Guessing that it is slow on Guatemalan prepaid data].
12. **Photos are mostly from one March 2016 shoot** plus compressed social-media JPEGs [Certain from file names]. Originals and recent photos are needed.
13. **Commerce is switched on with nothing to sell** (cart icon in header, `/cart` page) [Certain].

### Claims that need a source before they go on the new site
Per the project rule (no unsourced metrics or testimonials), each of these needs a document or a named person who will stand behind it. Until then the new site shows a labelled placeholder.

| Claim (current site) | Where | Source needed |
|---|---|---|
| "serves over 100 children" | Home | Current enrolment count and year |
| "over 1,000 scholarships and 1,600 school backpacks" in 12 years | Education, `/programs-1` | Program records |
| "over 150,000 meals" since 2013 | `/programs-1` | Meal logs or estimate method |
| "eliminated malnutrition among our participants" | `/programs-1` | Health measurement data. Strongest claim on the site; drop unless measured |
| "accelerated education programs endorsed by the Guatemalan Ministry of Education" | Education | Ministry name / document |
| "registered nonprofit" | Home | Registration type and number |
| Volunteer quote attributed to "Hakim, Volunteer 2014-2024" | Programs | Real, but it is the only testimonial and is yours. Your call whether a donor would read it as independent |

The About page also includes personal details about the founder's family and finances. Worth confirming Ricardo is comfortable with them on a public bilingual site.

---

## 3. Audiences and top tasks [Guessing until analytics arrive]

Without Squarespace Analytics or Search Console I cannot rank these by traffic. This is the working assumption.

| Audience | Language | Top tasks |
|---|---|---|
| **A. US and international donors and sponsors** (past volunteers, their networks) | English | 1. Decide it is legitimate (registration, who runs it, where money goes). 2. Give once or monthly. 3. Sponsor a child. 4. Get a tax receipt. |
| **B. Volunteers and visitors** (Antigua is about an hour away) | English, some Spanish | 1. Learn if and how to volunteer. 2. What a day looks like, cost, safety. 3. Contact. |
| **C. Local families, Guatemalan partners and donors** | Spanish | 1. What programs exist, for whom, schedule. 2. Where it is. 3. Contact (WhatsApp is likely the expected channel [Guessing]). 4. In-kind or local giving. |

Design consequence: Donate and Sponsor in the header in both languages; trust content (registration, transparency) one click from Donate; Spanish pages written for audience C, not translated donor copy.

---

## 4. Proposed sitemap

Separate URLs per language, `hreflang` pairs on every page, `x-default` pointing to English. Spanish slugs are in Spanish.

| Page | English | Español | Notes |
|---|---|---|---|
| Home | `/en/` | `/es/` | |
| About | `/en/about/` | `/es/nosotros/` | Story, founder, team |
| Transparency | `/en/about/transparency/` | `/es/nosotros/transparencia/` | Registration, use of funds, annual report. Needs real documents |
| Programs | `/en/programs/` | `/es/programas/` | |
| · Education | `/en/programs/education/` | `/es/programas/educacion/` | |
| · Nutrition | `/en/programs/nutrition/` | `/es/programas/nutricion/` | |
| · Health | `/en/programs/health/` | `/es/programas/salud/` | |
| · Vocational training | `/en/programs/vocational-training/` | `/es/programas/formacion-vocacional/` | |
| Sponsor a child | `/en/sponsor/` | `/es/apadrinar/` | Only if the sponsorship promises (photo, letter, message) can be kept for every sponsor |
| Donate | `/en/donate/` | `/es/donar/` | |
| · Thank you | `/en/donate/thank-you/` | `/es/donar/gracias/` | Post-payment return URL |
| Volunteer | `/en/volunteer/` | `/es/voluntariado/` | New; needs content from Ricardo |
| Contact | `/en/contact/` | `/es/contacto/` | |
| Privacy | `/en/privacy/` | `/es/privacidad/` | Required once we collect emails / donations |
| News | `/en/news/` | `/es/noticias/` | **Optional.** Build only if someone commits to posting monthly; a stale news page costs more trust than none |
| 404 | `/404.html` | | Bilingual |

Root `/` sends visitors to `/en/` with a 302 for now; a small Pages Function can later pick `/es/` from `Accept-Language` [Likely worth it for audience C].

---

## 5. Redirect map

Full list in `docs/_redirects.draft`. Every old URL gets a 301 to its English equivalent; the three 404 program URLs are redirected too, because the home page and possibly external sites link to them. Template pages (`/join`, `/beginners-guide*`) and `/cart` redirect to the nearest useful page.

Gap: I could not reach the Wayback Machine from here, so URLs from any site before March 2024 are not in the map [Certain that they are missing; Guessing that some exist]. The Squarespace XML export and Search Console's "Pages" report will close this.

---

## 6. Donation setup

### Current flow [Certain]
- Site `Donate now` → `http://genesis.causevox.com` (CauseVox, free plan with donor tips), which pays out to the personal sole-proprietorship Stripe account described in section 1.
- Since 11 Dec 2026 there is also a $30/month Stripe Payment Link in that same account, so CauseVox is no longer the only way in.
- Separate CauseVox subdomains (`projectgenesis`, `sponsorgenesis`) and volunteer-run GoFundMe pages also collect money under the name. Whether they are still active is unknown.

### Comparison (prices checked 11 Dec 2026 on each vendor's pricing page)

| | Stripe Checkout (custom) | Donorbox Standard | Givebutter | Every.org |
|---|---|---|---|---|
| Platform fee | 0% | 2.95% | 0% with donor tips on; 3% with tips off | 0% (donor tips) |
| Card processing | 2.2% + 30¢ with nonprofit rate, else 2.9% + 30¢ | 2.2% + 30¢ (Stripe nonprofit rate) | 2.9% + 30¢ | 2.2% + 30¢ (+1% non-US cards) |
| Monthly giving | Yes (Stripe Billing); we build the form | Yes | Yes | Yes [Likely; pricing page silent] |
| Tax receipts | We build them | Automatic | Automatic | Every.org issues them as the legal recipient |
| Donor self-service (cancel, change card) | Stripe customer portal | Donor portal | Donor portal | Every.org account |
| Moving existing monthly donors | Stripe-to-Stripe card migration on request [Likely]; PayPal subscriptions cannot move [Likely] | Team-led migration, $195 flat | Import, manual updates [Certain from help article] | Not offered [Likely] |
| Who must the org be | US 501(c)(3) or org in a Stripe country | Same (connects your Stripe) | US nonprofit [Likely] | US 501(c)(3), US fiscal sponsor, or equivalency determination [Certain] |
| Maintenance for us | Highest: we own code, receipts, webhooks | Low | Low | Lowest |

### Recommendation

**Now, while there is no US entity [Likely]:** use Stripe Payment Links in the existing account for one-time gifts, $30/month and $365/year sponsorship. No code to maintain; Stripe's customer portal lets donors cancel or change their card. The site embeds nothing: buttons link out to Stripe. Copy on Donate and Sponsor states plainly, in both languages, that gifts are not tax-deductible and how money reaches Guatemala. Retire CauseVox once its recurring donors (if any) have moved: both run on the same Stripe account, so moving them may not need donors to re-enter cards [Guessing; check whether CauseVox subscriptions live in that Stripe account or in CauseVox's own].

**When a fiscal sponsor or US nonprofit exists:**
- If the sponsor runs its own donation platform, use theirs; sponsors usually require it [Likely].
- Otherwise Donorbox Standard on the new entity's Stripe account. Fees are about 3 points above raw Stripe, but it gives receipts, monthly giving, a donor portal and a $195 donor migration without Claude maintaining payment code. Every.org is the cheaper option if a branded form and sponsorship features are not needed.
- Fiscal sponsors typically keep 5 to 10% of gifts [Guessing].

**Not recommended at any stage:** a custom Stripe Checkout build with receipts and webhooks. The fee saving on a small donor base does not pay for the maintenance.

Whatever is chosen, retire the extra CauseVox pages and ask the GoFundMe organisers to point to the new Donate page, so there is one place to give.

---

## 7. Stack, performance and accessibility

- **Astro** static site with built-in i18n routing (`/en/`, `/es/`, `prefixDefaultLocale: true`), content in Markdown content collections, one file per page per language [Likely best fit].
- **Cloudflare Pages**, deployed from this repo; preview deploys per branch; `_redirects` from section 5.
- **Forms** (contact, volunteer): a Pages Function with **Cloudflare Turnstile**, delivering to the org's email. No reCAPTCHA.
- **Newsletter**: provider to be chosen (open question). No embed until it is connected and tested end to end.
- **Staff editing without Claude**: a git-based CMS such as Pages CMS or Decap, so staff edit Markdown through a web form [Likely; decide in build phase].
- **Page weight budget** (per page, first visit, compressed): HTML + CSS ≤ 50 KB; JavaScript ≤ 20 KB of our own, none on content pages where avoidable; fonts ≤ 2 WOFF2 files, subset, ≤ 80 KB total; hero image ≤ 120 KB (AVIF/WebP, responsive `srcset`); **total ≤ 350 KB**. Donation provider's embed is loaded only on Donate / Sponsor. Target LCP < 2.5 s on throttled Slow 4G from a Latin American WebPageTest location.
- **Accessibility**: WCAG 2.2 AA. Checked with axe-core and Lighthouse in CI, plus a keyboard-only pass on Donate.

---

## 8. Design system plan

Follows Hakim's design rules (`design-skills.md` in the project files).

- **Skills**: the first page is built with `hallmark` (page scope; this is a marketing site). `--scope app` only for a tool screen such as an admin view. Any chart (for example sourced impact numbers) goes through `dataviz` first.
- **Lock the system after the first page**: `design.md` at the repo root, written from `tokens.css`, which is the single source of truth (role names: paper, ink, muted, rule, accent, focus, danger, display, body). Later pages read `design.md`; real differences go under `## Variants`, never local overrides. Waivers are recorded by gate number.
- **Fonts self-hosted** with licences in the repo; no Google Fonts or Typekit link. Must cover Spanish diacritics (á é í ó ú ñ ü ¿ ¡).
- **No duplicated colour hexes** across files; any hex that must repeat (web manifest, favicon SVG, `theme-color`) is listed in `design.md`.
- **Controls**: 44 px minimum tap target, focus ring never faded in, global `prefers-reduced-motion` rule.
- **Data regions get four states** (loading, empty, error, full): donation / sponsor form, newsletter sign-up, contact and volunteer forms, and news if built. Where a state's logic does not exist yet, it is listed for Hakim, not invented.
- **Content rule**: no invented metrics, testimonials, donor or partner logos. The claims table in section 2 shows labelled placeholders until sourced.
- **Lint**: `sloplint --render` until clean (fix every FAIL, fix or waive every REFLEX), then screenshots.

**Where the skills run.** `hallmark`, `unslop` and `sloplint` exist only on Hakim's Mac. Recommendation for the build phase [Likely]: copy those skill folders into this private repo under `.claude/skills/` and add `puppeteer-core` and Chromium to the cloud environment's setup script, so every cloud thread can build and lint without depending on the Mac being awake. Check hallmark's licence permits that copy. Use a Remote Control pass on the Mac only as a fallback. Until either is in place, cloud-built pages follow `design.md` by hand with `frontend-design` and are marked "not linted".

---

## 9. Handover and ownership

| Asset | Recommended owner | Why |
|---|---|---|
| Domain `genesisguatemala.org` | Org account (e.g. info@ mailbox), with Hakim as a second admin | Domain loss is the one unrecoverable failure |
| DNS | Cloudflare, on the org's Cloudflare account | Required for Pages + Turnstile + Email Routing |
| Cloudflare account | Org email as owner, Hakim as admin | |
| GitHub repo | Starts as `hnoah101/genesisguatemala-site`; transfer to a GitHub organisation owned by Project Genesis once it exists | Survives any one person leaving |
| Donation platform + payouts | The legal entity that receives donations | Legal requirement for receipts |
| Content editing | Staff via git-based CMS | No Claude needed for text and photo changes |

Cut-over checklist (build phase): lower DNS TTL a week ahead; ship `_redirects`; submit new sitemap in Search Console; keep Squarespace live (unpublished) for 30 days; real end-to-end test donation including receipt email.

---

## 10. Open questions for Hakim

**Legal and money (blocking the donation decision)**
1. Fiscal sponsor or US nonprofit: which route, and when? Until then the site states gifts are not tax-deductible. What is the Guatemalan registration type and number, if any?
2. How many CauseVox donors are there, average gift, and how many are monthly? Do their subscriptions live in the Stripe account or inside CauseVox?
2a. Have you asked an accountant how the pass-through to Ricardo is treated for tax? [Likely needed]
3. Are `projectgenesis.causevox.com`, `sponsorgenesis.causevox.com` and the GoFundMe pages still collecting? Who controls each?
4. How does child sponsorship work today: how many sponsors, and can the photo / letter / message promises be kept for each?

**Access and data**
5. Squarespace XML export (Settings → Import & Export) and Squarespace Analytics (top pages, country, device).
6. Google Search Console access, or permission to set it up.
7. Domain registrar and who holds the login; current DNS records (email MX especially, so mail does not break at cut-over).
8. Where do Contact form submissions go today?
9. Original photos, recent photos, and consent for photos of children on the public site.

**Content**
10. Sources for each claim in the table in section 2.
11. Who writes and reviews the Spanish: Ricardo, or another native speaker?
12. Volunteer program: is it open, what does it cost, any requirements?
13. Newsletter: which provider, if any, and who sends it?
14. Will anyone post news monthly? If not, we skip the News section.
15. Is the founder comfortable with the family and financial details on the About page?
