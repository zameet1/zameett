# Zameett SEO, GEO and UX upgrade report

Prepared: 2026-12-13

Status: implementation, review, merge and production verification complete. PR #100 was merged on 2026-12-13 and the Hostinger deployment was independently checked on the live domain.

## Scope completed in code

### Technical SEO and discovery

- Added explicit search and AI crawler policies while retaining protected-route exclusions.
- Added generated `/llms.txt` and `/llms-full.txt` endpoints sourced from existing service, pricing, policy and guide data.
- Added image references and more truthful per-page dates to the sitemap data.
- Removed obsolete page-level meta-keyword output.
- Added optional Bing verification support.
- Added an IndexNow verification endpoint and a safe changed-URL submission script; production use still requires `INDEXNOW_KEY`.
- Added an AI-discovery audit script and retained the existing link, content and built-output SEO audits.

### Entity and structured data

- Enriched the existing organization entity with supported areas of knowledge and a service offer catalogue.
- Switched the structured-data logo reference to the public PNG icon.
- Stabilized founder anchors so visible profiles and schema can reference the same URLs.
- Added pricing-page FAQ structured data from the FAQs already rendered on that page.
- Kept founding year, ratings, founder images and other unverified fields absent.

### GEO and content architecture

- Added four crawlable topic hubs for tech packs, abaya and modest wear, starting a fashion brand, and textile prints.
- Linked the journal and individual guides to the relevant topic hub and reflected the hierarchy in breadcrumbs.
- Kept article authorship generic until the owner confirms a named author or reviewer mapping.
- Added this entity profile and a measurement-focused AI visibility checklist.

### UX, accessibility and conversion clarity

- Simplified the homepage hero hierarchy and clarified the difference between published print and tech-pack starting prices.
- Reduced opacity-based page and reveal transitions so content remains readable during scrolling.
- Changed decorative footer titles that created duplicate heading hierarchy into non-heading text.
- Added a persistent, keyboard-accessible cookie-settings control.
- Improved portfolio filter state, image placeholders, lightbox keyboard trapping and focus restoration.
- Increased very small mobile pricing labels and restored visible focus treatment.
- Added an automatic expiry for seasonal Christmas styling without changing the underlying content.

### Measurement

- Preserved existing custom events and added standard aliases for lead generation, email and WhatsApp clicks, pricing views and file downloads.
- Did not add a purchase event because no verified payment confirmation source is documented for this implementation.

### Repository hygiene

- Added ignore rules for archive and backup artefacts so local `.zip` and `.tgz` files are not accidentally committed.
- Existing untracked archives were not deleted because they may be owner backups.
- Reused canonical numeric images where the same binary was already referenced; no indexed media URL was removed in bulk.

## Owner decisions still required

- `TODO(owner)`: confirm the legal founding year.
- `TODO(owner)`: approve named authors or reviewers and founder headshots.
- `TODO(owner)`: provide source URLs for public ratings or reviews.
- `TODO(owner)`: approve client logos separately from permission to show project work.
- `TODO(owner)`: document enough project evidence to turn four more references into full case studies.
- `TODO(owner)`: configure `INDEXNOW_KEY` if IndexNow submission is desired.

## Release checklist

Status meanings: **PASS** = verified in this release; **PENDING** = not yet run or awaiting production; **OWNER** = requires owner evidence or a business decision.

| Check | Status | Evidence or next action |
| --- | --- | --- |
| No broken internal application routes | PASS | `npm run audit:seo`: 77 routes, 27 posts, zero broken routes or missing assets. |
| No duplicate titles or descriptions in built output | PASS | `npm run audit:seo:built`: 74 built HTML pages, zero duplicate titles, descriptions or canonicals. |
| Blog content and intent checks pass | PASS | `npm run audit:seo:content`: 27 posts checked with no content or intent issues. |
| AI discovery files are internally consistent | PASS | `npm run audit:ai-discovery`: concise and full discovery documents generated with no issues. |
| ESLint passes | PASS | Full `npm run lint` completed without errors. |
| Full Next.js production build passes | PASS | Next.js 16.2.11 generated 88 routes and prepared the Hostinger runtime. |
| Home, service, pricing, portfolio, blog and contact routes render on desktop | PASS | Local production browser QA found no overflow, failed images or application console errors. |
| Representative routes render at phone width without horizontal overflow | PASS | Seven critical routes tested at 390 x 844; zero horizontal overflow or failed images. |
| Keyboard navigation and modal focus behavior work | PASS | Cookie dialog focus/escape and portfolio lightbox focus trap/restoration verified in browser. |
| Metadata, canonical, Open Graph and schemas are present and aligned | PASS | Built audit found zero invalid JSON-LD, breadcrumb, service identity, social or metadata-length issues. |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/llms-full.txt` return 200 | PASS | All four production endpoints returned 200; the sitemap includes the new topic hubs and excludes the disabled shop. |
| Production console is free of application errors | PASS | Homepage and representative service, pricing, portfolio, contact and topic pages produced no browser console errors. |
| Analytics aliases reach the configured analytics property | PENDING | Verify in realtime/debug reporting after deployment. |
| IndexNow key is configured and submissions are accepted | OWNER | Configure a valid key, then submit only changed canonical URLs. |
| Named authors, founding year, ratings and client logos are evidence-backed | OWNER | Complete the entity-profile TODOs; keep fields absent until then. |
| Pull request reviewed and merged | PASS | GitHub PR #100 merged cleanly into `master` as `fa8740128df82ec83e3ab378839cdac506b5e995`. |
| Hostinger deployment is live and independently checked | PASS | Eight key pages, discovery endpoints, schema types, canonicals, the PNG logo, hidden-shop redirect and 390px responsive layouts were verified on `https://zameett.com/`. |

## Expected impact and limits

The upgrade should make service scope, pricing routes, entity relationships, topic coverage and conversion actions easier for people and crawlers to understand. Topic hubs and concise discovery files can improve retrieval paths, while accessibility and hierarchy fixes can reduce avoidable friction. These are quality and discoverability improvements, not a promise of rankings, AI citations, traffic or leads. Measure Search Console visibility, qualified enquiries, referral sources and conversion actions over time before attributing impact.

---

## V2 follow-up: crawler rendering, consent, images and mobile flow

Prepared: 2026-12-13

Implementation status: complete and release-tested. The v2 release and image-build hotfix are merged and independently verified on production; the final service-worker header follow-up is release-tested locally and documented below.

### 1. Initial HTML now contains the real page

- Removed the root `src/app/loading.js`; retained local loaders only for `account`, `admin` and checkout routes.
- Added `RouteLoading` for those genuinely dynamic route groups.
- Extended `scripts/audit-built-seo.mjs` to fail on the legacy fallback, a hidden first H1, or a public page with anything other than one `<main>`.
- Before: the root fallback and hidden real page appeared sitewide. After: `/`, `/services/fashion-tech-packs`, `/pricing`, `/blog/tech-pack-cost` and `/solutions/abaya-manufacturer-pakistan` each return 200 with one H1, one main, no legacy fallback, and the real copy in the initial HTML.
- Contact was also moved from request-time page rendering to a static page shell with a local `Suspense` boundary around query-based form preselection. It is now part of the built HTML audit. Final result: 75 HTML pages, including `/contact`, with zero streaming-fallback, hidden-primary-heading or landmark issues.
- **Files:** `src/app/loading.js` (removed), `src/app/account/loading.js`, `src/app/admin/loading.js`, `src/app/shop/[slug]/checkout/loading.js`, `src/components/RouteLoading.js`, `src/app/contact/page.js`, `src/components/ContactProjectBrief.js`, `scripts/audit-built-seo.mjs`.

### 2. Images are generated for the static Hostinger runtime

- Added a Sharp build-time pipeline and manifest, run before every development or production build.
- Generated hashed AVIF and WebP variants at 480, 768, 1080, 1600 and 1920 pixels where the source supports them, plus 240, 320, 560 and 800 pixel card/LCP variants. Nothing is upscaled.
- `CoverImage` now emits `<picture>` and responsive source sets with a JPEG fallback; call sites have display-specific `sizes`, and the old query-string cache buster is gone.
- Measurement: 78 source images and 1,034 generated variants. Current raw homepage image total is 975.6 KiB; estimated 390 px / DPR 2 transfer is 166.2 KiB with AVIF or 210.5 KiB with WebP, both below the 250 KiB target. A second audit covers 6 non-home modules and 31 referenced public images.
- The first clean Hostinger image build took 14m 24s. Reducing AVIF encoder effort from 4 to 3, without changing quality, dimensions or formats, reduced a clean local generation from about 95s to 47.5s and the next clean Hostinger deployment to 6m 0s. Pipeline version 3 prevents stale effort-4 variants from being reused.
- `TODO(owner)`: replace `/images/21.jpeg` with an original at least 1920 px wide. The current 960 px image is capped at its native maximum desktop width until then.
- **Files:** `.gitignore`, `package.json`, `package-lock.json`, `scripts/optimize-images.mjs`, `scripts/audit-responsive-images.mjs`, `scripts/audit-non-home-responsive-images.mjs`, `src/generated/image-manifest.json`, `src/generated/image-sources.json`, `src/components/CoverImage.js`, `src/components/WorkShowcase.js`, `src/components/PortfolioGallery.js`, `src/components/TalaPortfolioFeature.js`, `src/app/page.js`, `src/app/blog/page.js`, `src/app/blog/[slug]/page.js`, `src/app/portfolio/tala-mahj/page.js`, `src/app/solutions/[slug]/page.js`, `src/app/supply-chain/page.js`, `src/app/globals.css`, `next.config.mjs`.

### 3. Basic consent blocks tracking before permission

- Added one `CONSENT_MODE` switch, defaulting to `basic`. GTM is now the single Google measurement source; direct GA4 loading was removed to stop duplicate page-view paths.
- In basic mode, Google, OpenAI and Whop scripts do not load before a choice. Because the current GTM container can contain both analytics and advertising tags, the mixed Google container is conservatively held until both categories are granted; advertising-only can load OpenAI and Whop without loading GTM.
- Reject or withdrawal clears `_wuid`, `_wuid_link`, `_wuid_link_domain`, `_wsc`, `_wsc_probed_at`, `_wfp`, `_ga*`, `_gid`, `_gat*`, `_gcl*` and matching pixel/attribution keys while preserving the consent record. Moving from granted to denied consent persists the choice, clears identifiers and hard-reloads the document so already-executed SDKs are unloaded.
- Before on live: Reject still requested Google Tag Manager, Google Analytics, Google Ads and OpenAI SDK hosts, and OpenAI/Whop identifiers remained. After in a fresh Chrome profile with seeded legacy IDs: `trackingRequests: []`, `nonEssentialStorageKeys: []`, analytics false, advertising false.
- Added `scripts/audit-consent-tracking.mjs` for repeatable fresh-profile Reject, analytics-only, advertising-only and Accept-then-withdraw scenarios. All four pass: no pre-choice tracker requests; no mixed Google request under partial consent; no denied-category IDs; and withdrawal records `reloadObserved: true` with zero post-reload tracker requests.
- `TODO(owner)`: confirm whether `basic` should remain the UK/EU mode. Advanced Consent Mode sends cookieless Google pings before consent and provides fuller modelling, while basic mode provides the stricter no-request-before-consent behaviour used here.
- `TODO(owner)`: confirm that `GTM-T7NL4P3W` contains the intended GA4 configuration tag and enable per-tag Additional Consent Checks before allowing this mixed container under only one granted category.
- **Files:** `src/lib/siteFlags.js`, `src/lib/consent.js`, `src/components/CookieConsent.js`, `src/components/GoogleTagManager.js`, `src/components/GoogleAnalytics.js` (removed), `src/components/OpenAIAdsPixel.js`, `src/app/layout.js`, `src/lib/analytics.js`, `scripts/audit-consent-tracking.mjs`.

### 4. Security headers are staged safely

- Added `Strict-Transport-Security: max-age=31536000; includeSubDomains` without preload and `Cross-Origin-Opener-Policy: same-origin`.
- Added a real `Content-Security-Policy-Report-Only` policy limited to the app plus the current Google, OpenAI, Whop and Supabase integrations. It is intentionally not enforcing yet.
- Local runtime browser console: zero CSP or application warnings/errors after Accept All on the homepage, portfolio and contact flow. The live homepage also produced zero warnings/errors after Accept All in a clean production browser sample.
- Local response-header dump:

  ```text
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy-Report-Only: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' https://whop.com; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://bzrcdn.openai.com https://t.whop.tw; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.google-analytics.com https://stats.g.doubleclick.net https://pagead2.googlesyndication.com https://bzrcdn.openai.com https://*.openai.com https://t.whop.tw https://*.whop.com https://*.whop.tw; font-src 'self' data:; connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://pagead2.googlesyndication.com https://bzrcdn.openai.com https://*.openai.com https://t.whop.tw https://*.whop.com https://*.whop.tw https://bcczrpjprndamwzqfowd.supabase.co wss://bcczrpjprndamwzqfowd.supabase.co; frame-src 'self' https://www.googletagmanager.com; worker-src 'self' blob:; manifest-src 'self'; media-src 'self'; upgrade-insecure-requests
  ```
- `TODO(owner)`: keep report-only until manual production console sampling covers public pages, sign-in/account, checkout and form flows with every supported consent state; then promote the same reviewed policy to enforcing CSP. No collection endpoint is enabled, avoiding a new public log-ingestion surface. Do not add HSTS preload until every subdomain is confirmed HTTPS-only.
- **Files:** `next.config.mjs`, `docs/upgrade-report.md`.

### 5. Metadata limits are enforced

- Added built-output failures for titles above 60 characters, descriptions outside 110–160 characters, and duplicate titles/descriptions.
- The rebuilt output has zero length or duplicate issues. Examples: About 50/148, Portfolio 48/152, Contact 45/145, How It Works 48/131, Services 45/134, and Abaya Tech Pack Designer 60/140 (title/description characters).
- All reviewed policy descriptions now fall between 135 and 153 characters.
- **Files:** `src/app/about/page.js`, `src/app/portfolio/page.js`, `src/app/services/page.js`, `src/app/services/[slug]/page.js`, `src/app/solutions/[slug]/page.js`, `src/app/blog/posts.js`, `src/components/PolicyPage.js`, `src/app/terms/page.js`, `scripts/audit-built-seo.mjs`.

### 6. Internal links now support important commercial and trust pages

- Founders are linked from About, the footer and blog bylines. Services/solutions include contextual guide links; guides include relevant service and case-study paths where verified; policies are linked from the decisions they govern.
- Distinct-page inbound links moved from: founders 1 to 71; Tala Mahj case study 2 to 5; tech-pack cost 2 to 4; tech-pack mistakes 2 to 4; editable template 1 to 4; low-MOQ solution 3 to 4. Relevant policy pages now receive at least 4 inbound pages.
- `scripts/audit-seo-links.mjs` now fails any indexable route below four distinct inbound pages. Final result: 77 routes, 27 posts, no broken links, no missing images/articles, no duplicate search intents and no inbound-link issues.
- **Files:** `src/app/about/page.js`, `src/app/pricing/page.js`, `src/app/services/[slug]/page.js`, `src/app/solutions/[slug]/page.js`, `src/app/blog/[slug]/page.js`, `src/components/Footer.js`, `src/components/PolicyPage.js`, `scripts/audit-seo-links.mjs`.

### 7. Blog evidence audit

Each of 27 articles has two real authoritative source links and its own generated social/schema image route. Sixteen have a suitable, permission-safe in-body figure from the repository; eleven carry an exact owner asset request instead of an unrelated stock image. The three textile articles link to the verified Tala Mahj case study; other clusters retain explicit evidence TODOs.

| Article | Figure | Hero review | Verified case study |
| --- | ---: | --- | --- |
| Abaya manufacturing cost | 1 | owner asset needed | TODO |
| Complete abaya manufacturing process | 1 | reviewed | TODO |
| How to create a tech pack for abayas | 1 | reviewed | TODO |
| Find a modest-fashion manufacturer | 0 | reviewed | TODO |
| Low MOQ vs bulk manufacturing | 0 | reviewed | TODO |
| Fabric guide for abayas | 1 | reviewed | TODO |
| Tech-pack mistakes | 0 | reviewed | TODO |
| Start a modest-fashion brand | 0 | reviewed | TODO |
| Private label vs custom manufacturing | 0 | owner asset needed | TODO |
| Fabric sourcing checklist | 1 | reviewed | TODO |
| Fashion production management | 1 | reviewed | TODO |
| What is a tech pack | 1 | reviewed | TODO |
| How to create a tech pack | 1 | reviewed | TODO |
| Tech-pack cost | 1 | reviewed | TODO |
| Tech-pack example | 1 | reviewed | TODO |
| Tech pack vs spec sheet vs pattern | 0 | reviewed | TODO |
| Send a design to a manufacturer | 0 | reviewed | TODO |
| Fashion collection development | 0 | reviewed | TODO |
| Types of garment samples | 0 | owner asset needed | TODO |
| Private-label abaya manufacturing | 0 | reviewed | TODO |
| Embroidered abaya manufacturing | 1 | reviewed | TODO |
| Abaya manufacturer MOQ | 0 | owner asset needed | TODO |
| Seamless repeat pattern | 1 | reviewed | Tala Mahj |
| Placement print vs all-over print | 1 | reviewed | Tala Mahj |
| Prepare textile print for production | 1 | reviewed | Tala Mahj |
| Bill of materials in fashion | 1 | reviewed | TODO |
| Fashion technical flats | 1 | reviewed | TODO |

- Reused hero groups remain visible as warnings rather than being hidden: `/services/manufacturing-2.jpeg`, `/images/14.jpeg`, `/images/techpack.jpeg`, `/services/abaya-1.jpeg` and `/services/abaya-3.jpeg` each serve two related posts.
- `TODO(owner)`: supply the eleven exact in-article assets listed by `npm run audit:seo:content` and permission-cleared category case studies for tech packs, modest wear and broader collection development.
- **Files:** `src/app/blog/posts.js`, `src/app/blog/evidence.js`, `src/app/blog/[slug]/page.js`, `src/app/blog/[slug]/article.module.css`, `src/app/blog/[slug]/opengraph-image.js`, `scripts/audit-content-seo.mjs`.

### 8. Mobile journey and contact form order

- At 375 × 812 the homepage moved from the measured 10,643 px (about 13 screens) to approximately 6,495 px (8 screens) without removing crawlable HTML.
- Core services, selected work, Why, process and evidence use compact scroll-snap rows; the first step of the enquiry form remains immediately interactive and tap targets remain at least 44 px.
- Contact-page mobile order now places the project brief panel before the contact-detail list. Browser checks found no horizontal overflow on either page.
- Final local browser measurement at 375 × 812: homepage 6,495 px / 7.999 screens, one H1, one main, zero overflow and zero broken images. Contact: form top 762 px, contact details top 2,543 px, query-selected Tech Pack service preserved, zero overflow and zero broken images.
- Live production measurement at 375 × 812 reproduced the 6,495 px / 7.999-screen homepage with zero overflow or broken images. The Contact form remained before the contact-detail block; desktop reproduced a 960 px AVIF hero at a 960 px rendered width with no upscaling.
- **Files:** `src/app/globals.css`, `src/app/page.js`, `src/app/contact/page.js`, `src/components/ContactProjectBrief.js`.

### 9. Service worker failures are visible and testable

- Desktop Chrome did not reproduce the original registration failure; the live worker registered, activated and controlled the page successfully even though Hostinger's static CDN returned the legacy `application/x-javascript` type.
- Production verification found that Hostinger overrode the intended static-file headers with a seven-day cache. The worker has therefore moved from `public/sw.js` to a dynamic root Route Handler so the application, rather than the static CDN rule, owns `application/javascript; charset=utf-8` and `no-cache, no-store, must-revalidate`.
- Registration errors are no longer swallowed; only a sanitised non-PII error name can be reported, and only after analytics consent.
- `scripts/smoke-hostinger-runtime.mjs` verifies status, JavaScript MIME and parse validity. The new Route Handler passes locally: 200, `application/javascript; charset=utf-8`, valid 1,762-byte JavaScript, no-store headers and an activated clean-Chrome registration.
- Desktop Chrome and the in-app browser are verified. **Android Chrome remains unverified**, so this task is not treated as fully cross-device complete.
- `TODO(owner)`: after deployment, reproduce registration, update and cache behaviour once in Android Chrome.
- **Files:** `src/components/PwaManager.js`, `src/app/sw.js/route.js`, `public/sw.js` (removed), `next.config.mjs`, `scripts/smoke-hostinger-runtime.mjs`.

### 10. Release safeguards and smaller items

- Shop remains temporarily redirected because the owner has not confirmed whether it is permanently closed.
- Added a build-ID marker and `scripts/verify-live-build.mjs` so post-deploy verification detects a stale Hostinger/CDN HTML response.
- Organization `sameAs` still contains only verified Instagram and Pinterest URLs.
- Sourced Google reviews are limited to three and retain their Google source link; without sourced review data the evidence block remains. No review/rating schema was added.
- `TODO(owner)`: decide whether Shop is permanently closed before changing redirects to 301.
- `TODO(owner)`: provide the real LinkedIn and Google Business Profile URLs before adding them to `sameAs`.
- `TODO(owner)`: provide public review URLs or configure the verified Google review feed.
- **Files:** `next.config.mjs`, `scripts/verify-live-build.mjs`, `src/components/AutoReviews.js`, `src/lib/siteFlags.js`, `docs/upgrade-report.md`.

### V2 local release evidence

- `npm run lint`: PASS.
- `npm run build`: PASS; Next.js 16.5.1 generated 88 routes and prepared the Hostinger Passenger output.
- `npm run audit:seo`: PASS; 77 routes, 27 posts, no link or inbound issues.
- `npm run audit:seo:content`: PASS with zero hard issues; evidence gaps are warnings/TODOs.
- `npm run audit:seo:built`: PASS; 75 HTML pages including the now-static Contact page, zero schema, social, canonical, breadcrumb, metadata, landmark or streaming issues.
- `npm run audit:ai-discovery`: PASS.
- `npm run audit:images`: PASS; estimated mobile image transfer remains below 250 KiB.
- `npm run audit:images:pages`: PASS; 6 non-home modules and 31 public image references checked.
- `npm run audit:consent` matrix: PASS for Reject, analytics-only, advertising-only and withdrawal; zero pre-choice requests, mixed GTM blocked under partial consent, denied-category identifiers cleared and withdrawal reload verified.
- `npm run smoke:runtime`: PASS; service worker MIME/parse and a representative generated blog social image (PNG, 61,527 bytes) both render successfully. A separate runtime sweep rendered all 27 social-image routes with zero failures.
- Local production browser QA: one H1 and one main, no horizontal overflow, no broken images, no runtime/CSP console warnings or errors, the form appears before contact details on mobile, the desktop hero is capped at its native 960 px width, and the portfolio lightbox plus Tala case-study AVIF images render.
- Dependency reproducibility: `npm ci --ignore-scripts --dry-run --offline` passes with Sharp declared directly.

### V2 production verification

- **PASS:** GitHub PR #102 merged into `master` as `2a34b20f674a523fa288f95650c81c0d40a96106`. Both canonical and cache-busted homepages exposed build ID `2a34b20f674a` after Hostinger switched versions.
- **PASS:** Image-build PR #103 merged as `7ed498aeb1b6e40499ffbc74a84c6d92f92eb650`; both live build-marker checks passed and the Hostinger deployment completed in 6m 0s instead of 14m 24s.
- **PASS:** Eight critical live routes returned 200 with one H1, one main, the expected canonical, real initial HTML and no root loading fallback: Home, Tech Packs, Pricing, Tech Pack Cost, Abaya Manufacturer, Contact, Founders and Tala Mahj.
- **PASS:** `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/llms-full.txt` returned 200. `/shop` returned a temporary 307 to `/pricing`, matching the unconfirmed Shop decision.
- **PASS:** Live HTML returned HSTS for one year with subdomains, COOP `same-origin`, and the staged CSP Report-Only policy. The homepage served responsive AVIF output; mobile and desktop browser checks found no overflow or broken images.
- **PASS:** The live consent matrix passed Reject, analytics-only, advertising-only and Accept-then-withdraw scenarios. There were no pre-choice requests, no mixed Google container under partial consent, no denied-category identifiers, and withdrawal hard-reloaded with zero post-reload tracker requests.
- **PASS:** Production Chrome registered and activated the service worker. The static-CDN MIME/cache discrepancy was reproduced and the dynamic Route Handler follow-up passed lint, full build, runtime smoke and clean-Chrome activation locally before release.
- **PASS:** Service-worker PR #104 merged as `608bc2c2bb1082a4791d75d2c663c239b0a03dc3`; the live build marker passed on canonical and cache-busted pages. `/sw.js` now returns `application/javascript; charset=utf-8`, `no-cache, no-store, must-revalidate`, and `Service-Worker-Allowed: /`; production runtime smoke and a clean-Chrome activated/controller check both pass.
- **NOT REPRESENTED AS TESTED:** Shop checkout is unavailable while Shop is disabled. Sign-in/account authenticated flows were not exercised with a real account during this release.
- **PENDING owner/device:** Android Chrome service-worker registration, update and offline/cache behaviour.
- **OWNER:** consent-mode choice; GTM GA4 and per-tag consent configuration; 1920 px hero; permanent/temporary Shop decision; real LinkedIn and Google Business Profile URLs; sourced public reviews; eleven article visuals and category case studies.

### Dependency security follow-up

- The release dependency graph was reviewed against the current npm advisory database. Before the patch, deployed dependencies included published critical/high Next.js and Sharp advisories.
- Framework packages are aligned at Next.js, `@next/mdx` and `eslint-config-next` 16.5.1; Sharp is 0.35.6. Existing `brace-expansion` and `js-yaml` overrides were moved to advisory-safe releases, and npm applied the remaining compatible transitive updates without `--force`.
- `npm audit --omit=dev --json`: PASS, zero production vulnerabilities. Full `npm audit --json`: PASS, zero vulnerabilities across production and development dependencies.
- The complete local Next.js 16 upgrade guide was reviewed before the code check. The repository has no removed 16.5 flags or runtime-config APIs; the intentional `images.qualities: [75, 90]` allowlist remains compatible with the Next.js 16 image restrictions.
- Regression evidence on Next.js 16.5.1: lint, full 88-route production build, all six SEO/AI/image audits, local runtime smoke and clean-Chrome service-worker activation pass.
