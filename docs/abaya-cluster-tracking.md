# Abaya search cluster tracking

Use this sheet once per month after the v3 abaya cluster is live. Search Console supplies impressions, clicks and average position. Enquiries must come from consented GA4 `generate_lead` events or the enquiry record, matched to the landing page/service; Search Console does not report enquiries.

## Query map

| URL | Primary query | Supporting phrases |
| --- | --- | --- |
| `/solutions/abaya-tech-pack-designer` | abaya tech pack designer | abaya tech pack; modest wear tech pack; abaya technical design |
| `/solutions/abaya-manufacturer-pakistan` | abaya manufacturer Pakistan | custom abaya manufacturer; abaya production Pakistan; modest wear manufacturer Pakistan |
| `/resources/abaya-measurement-spec-template` | abaya measurement spec template | abaya measurement chart; abaya points of measure; abaya measurement sheet |
| `/blog/how-to-create-a-tech-pack-for-abayas` | how to create a tech pack for abayas | abaya spec sheet; abaya tech pack guide; abaya measurement specification |
| `/blog/abaya-manufacturing-cost` | abaya manufacturing cost | abaya production cost; abaya manufacturing price; cost to manufacture abayas |
| `/blog/abaya-manufacturer-moq` | abaya manufacturer MOQ | abaya MOQ; minimum order abaya manufacturer; abaya order quantity |
| `/blog/complete-abaya-manufacturing-process` | abaya manufacturing process | how abayas are manufactured; abaya production process; abaya sampling process |
| `/blog/private-label-abaya-manufacturing` | private label abaya manufacturing | private label abaya manufacturer; custom abaya brand; abaya private label production |

These phrases are a measurement map, not instructions to repeat every phrase on a page. Keep each page centred on its distinct intent and review cannibalisation before changing titles or headings.

## Monthly Search Console and enquiry log

In Search Console, use the exact page URL as the page filter, record the same date range for all eight rows, and use the Web search type. Add enquiry counts from the same period only when the landing page or submitted service is known.

| Month (YYYY-MM) | URL | Impressions | Clicks | Average position | Enquiries | Notes / query movement |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `[YYYY-MM]` | `/solutions/abaya-tech-pack-designer` |  |  |  |  |  |
| `[YYYY-MM]` | `/solutions/abaya-manufacturer-pakistan` |  |  |  |  |  |
| `[YYYY-MM]` | `/resources/abaya-measurement-spec-template` |  |  |  |  |  |
| `[YYYY-MM]` | `/blog/how-to-create-a-tech-pack-for-abayas` |  |  |  |  |  |
| `[YYYY-MM]` | `/blog/abaya-manufacturing-cost` |  |  |  |  |  |
| `[YYYY-MM]` | `/blog/abaya-manufacturer-moq` |  |  |  |  |  |
| `[YYYY-MM]` | `/blog/complete-abaya-manufacturing-process` |  |  |  |  |  |
| `[YYYY-MM]` | `/blog/private-label-abaya-manufacturing` |  |  |  |  |  |

Copy the eight-row block for each new month. Also note the three leading non-brand queries per URL and any page overlap that may indicate cannibalisation.

## Search Console URL Inspection submission after deployment

After the production deployment is independently verified, inspect the canonical URL and select **Request indexing** for each page. Do not submit a URL before it returns the intended live page with a `200` response, self-canonical and indexable robots directives.

- [ ] `https://zameett.com/solutions/abaya-tech-pack-designer`
- [ ] `https://zameett.com/solutions/abaya-manufacturer-pakistan`
- [ ] `https://zameett.com/resources/abaya-measurement-spec-template`
- [ ] `https://zameett.com/blog/how-to-create-a-tech-pack-for-abayas`
- [ ] `https://zameett.com/blog/abaya-manufacturing-cost`
- [ ] `https://zameett.com/blog/abaya-manufacturer-moq`
- [ ] `https://zameett.com/blog/complete-abaya-manufacturing-process`
- [ ] `https://zameett.com/blog/private-label-abaya-manufacturing`

Record the submission date and the inspection result in the Notes column for the first post-deployment month.
