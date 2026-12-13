import { POSTS } from "../app/blog/posts.js";
import { GIGS } from "../app/services/gigs.js";
import { SOLUTIONS } from "../app/solutions/solutions.js";
import { PACKAGE_CATEGORIES, PRICING_PACKAGES } from "../data/pricing.js";
import { SERVICE_FAQS_BY_SLUG } from "../data/serviceFaqs.js";
import { POLICIES } from "./policyContent.js";
import { SITE_DESCRIPTION, SITE_LEGAL_NAME, SITE_URL } from "./seo.js";

const CONTACT_EMAIL = "hello@zameett.com";
const FOUNDERS_PATH = "/about/founders";
const GUIDE_LIMIT = 15;

const FREE_RESOURCES = Object.freeze([
  Object.freeze({
    title: "Abaya Measurement Spec Template",
    summary: "Ungated XLSX and print PDF with blank garment details, points of measure, size columns and revision fields. Values and tolerances must be confirmed for the actual style.",
    url: canonicalUrl("/resources/abaya-measurement-spec-template"),
    formats: "XLSX and PDF",
    updatedDate: "2026-12-13",
  }),
  Object.freeze({
    title: "Fashion Development Brief Checklist",
    summary: "A free planning checklist for defining a fashion-design, tech-pack, sampling or manufacturing enquiry.",
    url: canonicalUrl("/resources/fashion-development-brief-checklist"),
    formats: "Web page and PDF",
    updatedDate: "2026-11-21",
  }),
]);

const SERVICE_PRICE_CATEGORIES = Object.freeze({
  "fashion-tech-packs": "design-techpack",
  "custom-textile-patterns": "custom-print",
});

const KEY_POLICY_SLUGS = [
  "sampling-policy",
  "revision-policy",
  "refund-cancellation",
  "shipping-delivery",
];

function canonicalUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

function singleLine(value = "") {
  return String(value).replace(/\s+/g, " ").trim();
}

function formatUsd(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function normalizeFaqs(faqs = []) {
  return faqs.map((faq) => Array.isArray(faq)
    ? { question: singleLine(faq[0]), answer: singleLine(faq[1]) }
    : { question: singleLine(faq.question), answer: singleLine(faq.answer) });
}

function startingPriceForCategory(category) {
  const prices = PRICING_PACKAGES
    .filter((item) => item.category === category)
    .map((item) => item.price)
    .filter(Number.isFinite);
  return prices.length ? Math.min(...prices) : null;
}

function dateValue(post) {
  const value = post.updatedDate || post.date;
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

export const AI_DISCOVERY_DATA = Object.freeze({
  site: Object.freeze({
    name: "Zameett",
    legalName: SITE_LEGAL_NAME,
    companyStatus: "Registered company",
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    contactEmail: CONTACT_EMAIL,
    foundersUrl: canonicalUrl(FOUNDERS_PATH),
  }),
  coreServices: Object.freeze(GIGS.map((gig) => {
    const pricingCategory = SERVICE_PRICE_CATEGORIES[gig.slug];
    return Object.freeze({
      title: gig.title,
      short: gig.short,
      url: canonicalUrl(`/services/${gig.slug}`),
      summary: singleLine(gig.tagline),
      details: gig.intro.map(singleLine),
      deliverables: gig.list.map(singleLine),
      updatedDate: gig.updatedDate,
      startingPriceUsd: pricingCategory ? startingPriceForCategory(pricingCategory) : null,
      pricingNote: pricingCategory
        ? "Published packages; the brief and scope are reviewed before payment."
        : "Project-specific quotation after the product, scope, MOQ and supplier route are reviewed.",
      faqs: normalizeFaqs(SERVICE_FAQS_BY_SLUG[gig.slug]),
    });
  })),
  solutionServices: Object.freeze(SOLUTIONS.map((solution) => Object.freeze({
    title: `${solution.title} ${solution.titleAccent || ""}`.trim(),
    url: canonicalUrl(`/solutions/${solution.slug}`),
    summary: singleLine(solution.description),
    updatedDate: solution.updatedDate,
    fit: singleLine(solution.fit),
    timeline: singleLine(solution.timeline),
    moq: singleLine(solution.moq),
    pricing: singleLine(solution.pricing),
    quoteDescription: singleLine(solution.quoteDescription),
    deliverables: (solution.deliverables || []).map(singleLine),
    faqs: normalizeFaqs(solution.faqs),
  }))),
  pricingRoutes: Object.freeze(PACKAGE_CATEGORIES.map((category) => Object.freeze({
    title: category.title,
    summary: singleLine(category.summary),
    url: canonicalUrl(`/pricing#pricing-tab-${category.id}`),
    startingPriceUsd: startingPriceForCategory(category.id),
  }))),
  keyPolicies: Object.freeze(KEY_POLICY_SLUGS.map((slug) => Object.freeze({
    title: POLICIES[slug].title,
    summary: singleLine(POLICIES[slug].description),
    url: canonicalUrl(`/${slug}`),
  }))),
  freeResources: FREE_RESOURCES,
  selectedGuides: Object.freeze([...POSTS]
    .sort((left, right) => dateValue(right) - dateValue(left) || left.title.localeCompare(right.title))
    .slice(0, GUIDE_LIMIT)
    .map((post) => Object.freeze({
      title: post.title,
      summary: singleLine(post.description),
      url: canonicalUrl(`/blog/${post.slug}`),
      updatedDate: post.updatedDate || post.date,
    }))),
});

function priceLine(item) {
  return item.startingPriceUsd === null
    ? item.pricingNote
    : `Published packages from ${formatUsd(item.startingPriceUsd)}. ${item.pricingNote}`;
}

function faqMarkdown(faqs) {
  if (!faqs.length) return "- See the linked page for project-specific questions and scope details.";
  return faqs.map(({ question, answer }) => `### ${question}\n${answer}`).join("\n\n");
}

export function buildLlmsText() {
  const { site, coreServices, pricingRoutes, keyPolicies, freeResources, selectedGuides } = AI_DISCOVERY_DATA;
  const lines = [
    "# Zameett",
    "",
    `> ${site.description}`,
    "",
    `Canonical website: ${site.url}`,
    `Legal company name: ${site.legalName}`,
    `Company status: ${site.companyStatus}`,
    `Contact: ${site.contactEmail}`,
    `Co-founders: ${site.foundersUrl}`,
    "",
    "## Core services",
    "",
    ...coreServices.flatMap((service) => [
      `- [${service.short}](${service.url}) — ${service.summary} ${priceLine(service)}`,
    ]),
    "",
    "## Published package routes",
    "",
    ...pricingRoutes.map((route) => `- [${route.title}](${route.url}) — From ${formatUsd(route.startingPriceUsd)}. ${route.summary}`),
    "",
    "Sampling and manufacturing are quoted after project review. Manufacturing MOQ is project-specific and depends on the garment, fabric, colour, embellishment, trims, packaging and suppliers. Scope is confirmed before payment.",
    "",
    "## Free resources",
    "",
    ...freeResources.map((resource) => `- [${resource.title}](${resource.url}) — ${resource.formats}. Updated ${resource.updatedDate}. ${resource.summary}`),
    "",
    "## Key policies",
    "",
    ...keyPolicies.map((policy) => `- [${policy.title}](${policy.url}) — ${policy.summary}`),
    "",
    "## Selected guides",
    "",
    ...selectedGuides.map((guide) => `- [${guide.title}](${guide.url}) — Updated ${guide.updatedDate}. ${guide.summary}`),
    "",
    "## More detail",
    "",
    `- [Full service summaries and FAQs](${canonicalUrl("/llms-full.txt")})`,
    `- [All services](${canonicalUrl("/services")})`,
    `- [Pricing](${canonicalUrl("/pricing")})`,
    `- [Portfolio](${canonicalUrl("/portfolio")})`,
    `- [Contact](${canonicalUrl("/contact")})`,
    "",
  ];
  return lines.join("\n");
}

export function buildLlmsFullText() {
  const { site, coreServices, solutionServices, freeResources } = AI_DISCOVERY_DATA;
  const lines = [
    "# Zameett: services and frequently asked questions",
    "",
    `> ${site.description}`,
    "",
    `Concise guide: ${canonicalUrl("/llms.txt")}`,
    `Legal company name: ${site.legalName}`,
    `Company status: ${site.companyStatus}`,
    `Contact: ${site.contactEmail}`,
    "",
    "## Core service pages",
    "",
  ];

  coreServices.forEach((service) => {
    lines.push(
      `## ${service.title}`,
      "",
      `Canonical URL: ${service.url}`,
      `Last updated: ${service.updatedDate}`,
      `Pricing: ${priceLine(service)}`,
      "",
      service.summary,
      "",
      ...service.details.flatMap((paragraph) => [paragraph, ""]),
      "### Typical deliverables",
      "",
      ...service.deliverables.map((item) => `- ${item}`),
      "",
      "### Frequently asked questions",
      "",
      faqMarkdown(service.faqs),
      "",
    );
  });

  lines.push("## Specialist service pages", "");
  solutionServices.forEach((service) => {
    lines.push(
      `## ${service.title}`,
      "",
      `Canonical URL: ${service.url}`,
      `Last updated: ${service.updatedDate}`,
      "",
      service.summary,
      "",
      service.fit ? `Best fit: ${service.fit}` : "",
      service.timeline ? `Timeline: ${service.timeline}` : "",
      service.moq ? `MOQ or quantity basis: ${service.moq}` : "",
      service.pricing ? `Pricing: ${service.pricing}` : "",
      service.quoteDescription ? `Quotation brief: ${service.quoteDescription}` : "",
      "",
      "### Typical deliverables",
      "",
      ...service.deliverables.map((item) => `- ${item}`),
      "",
      "### Frequently asked questions",
      "",
      faqMarkdown(service.faqs),
      "",
    );
  });

  lines.push("## Free resources", "");
  freeResources.forEach((resource) => {
    lines.push(
      `### ${resource.title}`,
      "",
      `Canonical URL: ${resource.url}`,
      `Formats: ${resource.formats}`,
      `Last updated: ${resource.updatedDate}`,
      "",
      resource.summary,
      "",
    );
  });

  return `${lines.filter((line, index) => line || lines[index - 1] !== "").join("\n").trim()}\n`;
}
