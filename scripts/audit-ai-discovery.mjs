import fs from "node:fs";
import path from "node:path";
import {
  AI_DISCOVERY_DATA,
  buildLlmsFullText,
  buildLlmsText,
} from "../src/lib/aiDiscovery.js";
import { PRICING_PACKAGES } from "../src/data/pricing.js";

const issues = [];
const concise = buildLlmsText();
const full = buildLlmsFullText();

function check(condition, message) {
  if (!condition) issues.push(message);
}

function countOccurrences(source, value) {
  if (!value) return 0;
  return source.split(value).length - 1;
}

function startingPrice(category) {
  const values = PRICING_PACKAGES
    .filter((item) => item.category === category)
    .map((item) => item.price)
    .filter(Number.isFinite);
  return values.length ? Math.min(...values) : null;
}

for (const [name, source] of [["llms.txt", concise], ["llms-full.txt", full]]) {
  check(source.startsWith("# "), `${name} must start with a Markdown H1`);
  check(source.endsWith("\n"), `${name} must end with a newline`);
  check(!/\b(?:undefined|null|NaN)\b/.test(source), `${name} contains an unresolved value`);
  check(!/https:\/\/zameett\.com\/(?:api|account|admin|auth|reset-password|sign-in|shop\/success|shop\/[^/]+\/checkout)(?:[/?#]|$)/.test(source), `${name} exposes a private route`);
}

check(AI_DISCOVERY_DATA.selectedGuides.length === 15, "llms.txt must contain exactly 15 selected guides");
check(new Set(AI_DISCOVERY_DATA.selectedGuides.map((guide) => guide.url)).size === 15, "selected guide URLs must be unique");

for (const service of AI_DISCOVERY_DATA.coreServices) {
  check(countOccurrences(concise, service.url) === 1, `llms.txt must list ${service.url} exactly once`);
  check(countOccurrences(full, service.url) === 1, `llms-full.txt must list ${service.url} exactly once`);
  check(service.faqs.length > 0, `${service.url} has no shared FAQs`);
  for (const faq of service.faqs) {
    check(full.includes(`### ${faq.question}\n${faq.answer}`), `${service.url} FAQ is missing from llms-full.txt: ${faq.question}`);
  }
}

for (const service of AI_DISCOVERY_DATA.solutionServices) {
  check(countOccurrences(full, service.url) === 1, `llms-full.txt must list ${service.url} exactly once`);
  check(service.faqs.length > 0, `${service.url} has no FAQs`);
  for (const faq of service.faqs) {
    check(full.includes(`### ${faq.question}\n${faq.answer}`), `${service.url} FAQ is missing from llms-full.txt: ${faq.question}`);
  }
}

for (const route of AI_DISCOVERY_DATA.pricingRoutes) {
  const category = new URL(route.url).hash.replace("#pricing-tab-", "");
  check(route.startingPriceUsd === startingPrice(category), `${route.title} starting price does not match pricing.js`);
  check(concise.includes(`From $${route.startingPriceUsd}`), `${route.title} starting price is missing from llms.txt`);
}

for (const policy of AI_DISCOVERY_DATA.keyPolicies) {
  check(concise.includes(`[${policy.title}](${policy.url})`), `${policy.title} is missing from llms.txt`);
}

for (const guide of AI_DISCOVERY_DATA.selectedGuides) {
  check(concise.includes(`[${guide.title}](${guide.url})`), `${guide.title} is missing from llms.txt`);
}

const routeFiles = [
  "src/app/llms.txt/route.js",
  "src/app/llms-full.txt/route.js",
];
for (const file of routeFiles) {
  const source = fs.readFileSync(path.resolve(file), "utf8");
  check(source.includes('export const dynamic = "force-static"'), `${file} must opt into static generation`);
  check(source.includes('export const revalidate = false'), `${file} must disable time-based revalidation`);
  check(source.includes('"Content-Type": "text/plain; charset=utf-8"'), `${file} must return UTF-8 plain text`);
}

const result = {
  conciseBytes: Buffer.byteLength(concise),
  fullBytes: Buffer.byteLength(full),
  coreServices: AI_DISCOVERY_DATA.coreServices.length,
  specialistServices: AI_DISCOVERY_DATA.solutionServices.length,
  serviceFaqs: AI_DISCOVERY_DATA.coreServices.reduce((sum, service) => sum + service.faqs.length, 0),
  specialistFaqs: AI_DISCOVERY_DATA.solutionServices.reduce((sum, service) => sum + service.faqs.length, 0),
  selectedGuides: AI_DISCOVERY_DATA.selectedGuides.length,
  keyPolicies: AI_DISCOVERY_DATA.keyPolicies.length,
  issues,
};

console.log(JSON.stringify(result, null, 2));
if (issues.length) process.exitCode = 1;
