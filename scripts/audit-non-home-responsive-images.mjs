import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(projectRoot, "public");
const manifest = JSON.parse(
  fs.readFileSync(path.join(projectRoot, "src/generated/image-sources.json"), "utf8"),
);

const targetModules = [
  "src/app/solutions/[slug]/page.js",
  "src/app/blog/page.js",
  "src/app/supply-chain/page.js",
  "src/components/TalaPortfolioFeature.js",
  "src/components/PortfolioGallery.js",
  "src/app/portfolio/tala-mahj/page.js",
];

const dataModules = [
  "src/app/solutions/solutions.js",
  "src/data/portfolio.js",
  "src/data/caseStudies.js",
];

const representativeSlots = [
  {
    name: "blog index LCP",
    src: "/blog/zameett-journal-hero.webp",
    cases: [
      { label: "mobile 2x", cssWidth: 390, dpr: 2 },
      { label: "desktop", cssWidth: 749, dpr: 1 },
    ],
  },
  {
    name: "solution LCP",
    src: "/services/abaya-1.jpeg",
    cases: [
      { label: "mobile 2x", cssWidth: 390, dpr: 2 },
      { label: "desktop", cssWidth: 547, dpr: 1 },
    ],
  },
  {
    name: "supply-chain feature",
    src: "/services/manufacturing-1.jpeg",
    cases: [
      { label: "mobile 2x", cssWidth: 390, dpr: 2 },
      { label: "desktop", cssWidth: 662, dpr: 1 },
    ],
  },
  {
    name: "portfolio card",
    src: "/images/09.jpeg",
    cases: [
      { label: "mobile 2x", cssWidth: 390, dpr: 2 },
      { label: "desktop", cssWidth: 475, dpr: 1 },
    ],
  },
  {
    name: "Tala feature",
    src: "/portfolio/tala-mahj/tala-christmas-mahjong-mat.webp",
    cases: [
      { label: "mobile 2x", cssWidth: 390, dpr: 2 },
      { label: "desktop", cssWidth: 640, dpr: 1 },
    ],
  },
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function read(relativePath) {
  return fs.readFileSync(path.join(projectRoot, relativePath), "utf8");
}

function variantsFor(src, format) {
  return manifest[src]?.[format] || [];
}

function selectVariant(variants, requestedWidth) {
  return variants.find(([width]) => width >= requestedWidth) || variants.at(-1);
}

function auditVariantFile(src, format, variant) {
  if (!variant) {
    fail(`${src} has no ${format.toUpperCase()} variants`);
    return;
  }

  const [, url] = variant;
  const filePath = path.join(publicDir, url.replace(/^\//, ""));
  if (!fs.existsSync(filePath)) fail(`${src} references missing ${format.toUpperCase()} file ${url}`);
}

for (const relativePath of targetModules) {
  const source = read(relativePath);
  if (/from\s+["']next\/image["']/.test(source) || /<Image\b/.test(source)) {
    fail(`${relativePath} still renders public imagery through a direct next/image call`);
  }
  if (!source.includes("CoverImage")) fail(`${relativePath} does not use CoverImage`);

  const calls = source.match(/<CoverImage\b[\s\S]*?\/>/g) || [];
  if (!calls.length) fail(`${relativePath} has no CoverImage call sites`);
  for (const call of calls) {
    if (!/\bsizes=/.test(call)) fail(`${relativePath} has a CoverImage call without sizes`);
  }
}

const lcpChecks = [
  ["src/app/blog/page.js", /<CoverImage[\s\S]*?priority[\s\S]*?\/>/],
  ["src/app/solutions/[slug]/page.js", /<CoverImage[\s\S]*?priority[\s\S]*?\/>/],
  ["src/app/portfolio/tala-mahj/page.js", /<CoverImage[\s\S]*?preload[\s\S]*?\/>/],
];

for (const [relativePath, pattern] of lcpChecks) {
  if (!pattern.test(read(relativePath))) fail(`${relativePath} lost its above-the-fold loading hint`);
}

const imageLiteralPattern = /["'](\/(?:blog|images|portfolio|services)\/[^"']+\.(?:avif|jpe?g|png|webp))["']/gi;
const referencedSources = new Set();
for (const relativePath of [...targetModules, ...dataModules]) {
  const source = read(relativePath);
  for (const match of source.matchAll(imageLiteralPattern)) referencedSources.add(match[1]);
}

for (const src of referencedSources) {
  if (!manifest[src]) {
    fail(`${src} is referenced by an audited module but missing from the responsive image manifest`);
    continue;
  }
  for (const format of ["avif", "webp"]) {
    const variants = variantsFor(src, format);
    auditVariantFile(src, format, variants[0]);
    auditVariantFile(src, format, variants.at(-1));
  }
}

for (const slot of representativeSlots) {
  for (const format of ["avif", "webp"]) {
    const variants = variantsFor(slot.src, format);
    if (!variants.length) {
      fail(`${slot.name} has no ${format.toUpperCase()} source set`);
      continue;
    }

    for (const testCase of slot.cases) {
      const requestedWidth = Math.ceil(testCase.cssWidth * testCase.dpr);
      const selected = selectVariant(variants, requestedWidth);
      auditVariantFile(slot.src, format, selected);
      if (!selected) continue;

      const [selectedWidth] = selected;
      const largestWidth = variants.at(-1)[0];
      if (largestWidth >= requestedWidth && selectedWidth > requestedWidth * 1.5) {
        fail(
          `${slot.name} ${testCase.label} selects ${selectedWidth}px ${format.toUpperCase()} for a ${requestedWidth}px target`,
        );
      }
      console.log(
        `PASS ${slot.name} · ${testCase.label} · ${format.toUpperCase()} ${selectedWidth}px`,
      );
    }
  }
}

if (failures.length) {
  console.error("\nNon-home responsive image audit failed:");
  for (const message of failures) console.error(`- ${message}`);
  process.exit(1);
}

console.log(
  `\nNon-home responsive image audit passed for ${targetModules.length} modules and ${referencedSources.size} referenced public images.`,
);
