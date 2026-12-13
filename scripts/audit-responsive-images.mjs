import { readFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const manifest = JSON.parse(
  await readFile(path.join(projectRoot, "src", "generated", "image-manifest.json"), "utf8"),
);

const requiredWidths = [480, 768, 1080, 1600, 1920];
const problems = [];
for (const [src, entry] of Object.entries(manifest.images)) {
  for (const format of manifest.formats) {
    const variants = entry.variants[format] || [];
    for (const variant of variants) {
      if (variant.width > entry.source.width) {
        problems.push(`${src}: ${format} ${variant.width}px upscales ${entry.source.width}px source`);
      }
    }
    for (const width of requiredWidths.filter((candidate) => candidate <= entry.source.width)) {
      if (!variants.some((variant) => variant.width === width)) {
        problems.push(`${src}: missing ${format} ${width}px requested variant`);
      }
    }
  }
}

const homepageSlots = [
  ["/images/21.jpeg", 390, "hero"],
  ["/images/03.jpeg", 270, "collection-design card"],
  ["/images/06.jpeg", 270, "modest-wear card"],
  ["/images/11.jpeg", 270, "atelier card"],
  ["/images/19.jpeg", 270, "sampling card"],
  ["/images/23.jpeg", 270, "production card"],
  ["/images/24.jpeg", 270, "finished-collection card"],
];

function closestDensityVariant(variants, renderedWidth, dpr = 2) {
  const ordered = [...variants].sort((a, b) => a.width - b.width);
  return ordered.find((variant) => variant.width >= renderedWidth * dpr) || ordered.at(-1);
}

function estimate(format) {
  let bytes = 0;
  const selections = [];
  for (const [src, renderedWidth, label] of homepageSlots) {
    const entry = manifest.images[src];
    if (!entry) {
      problems.push(`Homepage source missing from manifest: ${src}`);
      continue;
    }
    const selected = closestDensityVariant(entry.variants[format], renderedWidth);
    const intrinsicRatio = selected.width / renderedWidth;
    if (intrinsicRatio > 2.1) {
      problems.push(`${label}: ${selected.width}px candidate is ${intrinsicRatio.toFixed(2)}x a ${renderedWidth}px mobile slot`);
    }
    bytes += selected.bytes;
    selections.push(`${label} ${selected.width}px`);
  }
  return { bytes, selections };
}

const originalBytes = homepageSlots.reduce(
  (total, [src]) => total + (manifest.images[src]?.source.bytes || 0),
  0,
);
const avif = estimate("avif");
const webp = estimate("webp");

console.log("Responsive image audit");
console.log(`- Sources: ${Object.keys(manifest.images).length}`);
console.log(`- Homepage original image total: ${(originalBytes / 1024).toFixed(1)} KiB`);
console.log(`- Homepage mobile AVIF estimate (390px viewport, DPR 2): ${(avif.bytes / 1024).toFixed(1)} KiB`);
console.log(`- Homepage mobile WebP estimate (390px viewport, DPR 2): ${(webp.bytes / 1024).toFixed(1)} KiB`);
console.log(`- AVIF selections: ${avif.selections.join(", ")}`);
console.log(`- WebP selections: ${webp.selections.join(", ")}`);

if (avif.bytes > 250 * 1024) problems.push("Homepage mobile AVIF estimate exceeds 250 KiB target");
if (problems.length) {
  console.error("\nAudit failed:");
  for (const problem of problems) console.error(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log("- PASS: requested widths exist, no variants upscale, mobile estimate is below 250 KiB.");
}
