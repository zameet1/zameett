# AI search visibility checklist

Reviewed: 2026-12-13

This checklist supports discoverability in conventional search and answer engines. It does not guarantee citation, ranking, traffic or inclusion in an AI-generated answer. `llms.txt` is a community proposal and a discovery aid, not an official ranking standard or a replacement for crawlable HTML, canonical URLs, sitemaps or structured data.

## Crawl and discovery

- [x] Keep important pages server-rendered and reachable through normal internal links.
- [x] Publish `/robots.txt` with a default public rule and explicit rules for relevant search and AI crawler user agents.
- [x] Keep account, checkout, admin and API routes out of public crawl paths.
- [x] Publish `/sitemap.xml` from canonical site data, with per-page modification dates where the repository provides them.
- [x] Publish a concise `/llms.txt` and an extended `/llms-full.txt` generated from the same service, pricing, policy and article data used by the website.
- [ ] Verify `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/llms-full.txt` after every production deployment.
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools, then monitor discovery and indexing rather than assuming submission equals indexing.

## Entity consistency

- [x] Use one canonical organization description and one canonical website URL.
- [x] Connect the website, organization and founder entities with stable `@id` values and canonical URLs.
- [x] Use a crawlable PNG logo in organization schema.
- [x] Describe only the services and areas of knowledge already supported by public pages.
- [ ] Complete the owner confirmations in `docs/entity-profile.md` before adding `foundingDate`, named article authors, founder photos, ratings or client logos.
- [ ] Review Google Business Profile and controlled social profiles quarterly for consistent name, description, website and contact details.

## Quotable, evidence-led content

- [x] Provide clear service scope, deliverables, process, pricing route, project-specific timing and FAQs on commercial pages.
- [x] Provide crawlable topic hubs that group related guides without creating duplicate search-intent pages.
- [x] Link guides to the relevant commercial page, pricing, portfolio and contact route.
- [x] Keep pricing distinctions explicit: published packages are not the same as project-specific sampling or production quotes.
- [ ] Add named authors or reviewers only after the owner confirms responsibility and evidence.
- [ ] Build four more permission-cleared case studies with the exact brief, Zameett role, deliverables, decisions and source-backed outcome.
- [ ] Add concise key-fact or comparison sections only where they answer a distinct user question and can be supported by the page evidence.
- [ ] Review articles for substantive updates; do not change a date merely to make content look fresh.

## Structured data checks

- [x] Keep `Organization` and `WebSite` data aligned with visible site content.
- [x] Keep service, FAQ and breadcrumb markup on the pages where those elements are visible.
- [x] Keep article dates and breadcrumb hierarchy aligned with the rendered article.
- [ ] Run the built-output SEO audit and Google's Rich Results Test on representative pages after deployment.
- [ ] Do not add `Review` or `AggregateRating` schema until the rating and source are independently verifiable.
- [ ] Do not add schema fields that exist only for crawlers and are absent or contradicted on the page.

## Freshness and indexing operations

- [x] Keep an IndexNow key endpoint and submission script available for explicitly changed canonical URLs.
- [ ] Configure `INDEXNOW_KEY` in the production environment before using IndexNow.
- [ ] Submit only changed or removed canonical URLs; do not mass-submit unchanged URLs as a ranking tactic.
- [ ] Inspect high-value URLs in Search Console after meaningful changes and record the indexing result.
- [ ] Maintain a monthly log of indexed pages, top queries, clicks, impressions, CTR, average position and page experience.

## Measurement

- [x] Preserve the existing lead event and add standard analytics aliases for lead generation, contact clicks, pricing views and downloads.
- [ ] Confirm the analytics aliases in realtime/debug reporting after deployment.
- [ ] Add a purchase event only after a verified checkout or payment confirmation can supply trustworthy transaction data.
- [ ] Record qualified enquiries by landing page, country, source/medium and service interest without exposing personal data.
- [ ] Compare AI/referral traffic and assisted leads month over month; treat small samples as directional.
- [ ] Test a fixed set of factual prompts in major answer engines monthly and record whether Zameett is cited, which page is used and whether the answer is accurate.

### Monthly prompt set

Run the same prompts in ChatGPT, Perplexity, Gemini or Google AI Overviews, Copilot and Claude. Test from the same target market where practical. Record the date, engine, whether Zameett was mentioned, the cited Zameett URL, competing sources and whether the answer described Zameett accurately.

| # | Prompt | Primary intent / page to evaluate |
| --- | --- | --- |
| 1 | What should a small UK fashion brand look for in a tech pack designer? | Commercial tech-pack service |
| 2 | How much does a fashion tech pack cost in 2026? | Tech-pack cost guide and pricing |
| 3 | What should a production-ready clothing tech pack include? | Tech-pack service and explainer |
| 4 | What is the difference between a tech pack, spec sheet and technical flat? | Comparison guide |
| 5 | Technical flat drawing versus fashion illustration: which does a manufacturer need? | Technical-flat guide |
| 6 | What should an abaya tech pack include? | Abaya tech-pack guide and service |
| 7 | How do I find an abaya manufacturer in Pakistan? | Manufacturer checklist and modest-wear route |
| 8 | What affects an abaya manufacturer's MOQ? | MOQ guide |
| 9 | Why should a fashion brand approve a sample before bulk production? | Sampling service and guide |
| 10 | What types of garment samples are used before production? | Garment-sample guide |
| 11 | How long does clothing sampling take and what affects the timeline? | Sampling service |
| 12 | Who can help develop an abaya collection from design to sampling? | Modest-wear product development |
| 13 | How do I hire a custom textile print designer for a clothing collection? | Textile print service |
| 14 | What makes a seamless repeat pattern production ready? | Seamless-repeat guide |
| 15 | Placement print versus all-over print: which is right for clothing? | Print comparison guide |
| 16 | Which file formats, colour modes and DPI should textile print artwork use? | Print-production guide |
| 17 | What documents do I need before sending a clothing design to a manufacturer? | Manufacturer-preparation guide |
| 18 | How do I start a modest fashion brand with a controlled development process? | Brand-starting guide and topic hub |
| 19 | Can a fashion design studio work under an NDA? | FAQ and contact route |
| 20 | How should a brand compare design-only, sampling and manufacturing support? | Services, process and pricing pages |

Use a monthly sheet with these columns: `Date`, `Market`, `Engine`, `Prompt #`, `Mentioned?`, `Cited URL`, `Competitor sources`, `Answer accurate?`, `Correction or content action`. A single appearance is not a trend; review patterns over at least three monthly checks.

## Quality guardrails

- Never use keyword stuffing, doorway country pages, copied competitor copy, automated backlinks or manipulative anchor text.
- Never publish a review, client identity, certification, result, MOQ, price, turnaround or in-house capability that is not supported by evidence.
- Preserve useful indexed URLs and use redirects only when a URL change is necessary.
- Prefer one stronger page per search intent; resolve overlap through clearer positioning and internal linking rather than duplicating pages.
- Verify mobile layout, keyboard access, reduced-motion behavior, page metadata and internal links before release.
