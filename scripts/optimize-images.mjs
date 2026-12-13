import { createHash } from "node:crypto";
import { access, mkdir, readFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const projectRoot = process.cwd();
const publicRoot = path.join(projectRoot, "public");
const outputDirectoryName = "_responsive-images";
const outputRoot = path.join(publicRoot, outputDirectoryName);
const manifestPath = path.join(projectRoot, "src", "generated", "image-manifest.json");
const manifestTempPath = `${manifestPath}.tmp`;
const sourceSetManifestPath = path.join(projectRoot, "src", "generated", "image-sources.json");
const sourceSetManifestTempPath = `${sourceSetManifestPath}.tmp`;

const pipelineVersion = 2;
const requestedWidths = [480, 768, 1080, 1600, 1920];
// Card and thumbnail widths prevent a 480px minimum from being downloaded into
// roughly 120-270px mobile slots, while 800px keeps the 390px hero near DPR 2.
// The requested editorial widths remain intact.
const supportingWidths = [240, 320, 560, 800];
const targetWidths = [...supportingWidths, ...requestedWidths];
const formats = {
  avif: { quality: 52, effort: 4 },
  webp: { quality: 72, effort: 4, smartSubsample: true },
};
const supportedExtensions = new Set([".avif", ".jpeg", ".jpg", ".png", ".webp"]);

sharp.cache(false);

function toPosixPath(filePath) {
  return filePath.split(path.sep).join("/");
}

function publicUrlFor(filePath) {
  return `/${toPosixPath(path.relative(publicRoot, filePath))}`;
}

function digest(value, length = 16) {
  return createHash("sha256").update(value).digest("hex").slice(0, length);
}

function safeStem(relativePath) {
  const extension = path.extname(relativePath);
  return relativePath
    .slice(0, -extension.length)
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

function orientedDimensions(metadata) {
  const swapsAxes = metadata.orientation >= 5 && metadata.orientation <= 8;
  return {
    width: swapsAxes ? metadata.height : metadata.width,
    height: swapsAxes ? metadata.width : metadata.height,
  };
}

function widthsFor(sourceWidth) {
  const widths = targetWidths.filter((width) => width <= sourceWidth);
  // Preserve a native-width modern-format candidate when the source falls
  // between requested breakpoints. Never add a candidate above 1920px.
  if (sourceWidth <= requestedWidths.at(-1) && !widths.includes(sourceWidth)) {
    widths.push(sourceWidth);
  }
  return [...new Set(widths)].sort((a, b) => a - b);
}

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name === outputDirectoryName) continue;
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(absolutePath)));
    else if (supportedExtensions.has(path.extname(entry.name).toLowerCase())) files.push(absolutePath);
  }
  return files;
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readPreviousManifest() {
  try {
    return JSON.parse(await readFile(manifestPath, "utf8"));
  } catch {
    return null;
  }
}

function variantAbsolutePath(variant) {
  return path.join(publicRoot, variant.src.replace(/^\//, ""));
}

async function canReuse(entry, sourceHash) {
  if (!entry || entry.pipelineVersion !== pipelineVersion || entry.sourceHash !== sourceHash) return false;
  const variants = Object.values(entry.variants || {}).flat();
  if (!variants.length) return false;
  return (await Promise.all(variants.map((variant) => fileExists(variantAbsolutePath(variant))))).every(Boolean);
}

async function encodeVariant({ sourcePath, relativePath, width, format }) {
  const image = sharp(sourcePath, { animated: false })
    .rotate()
    .resize({ width, withoutEnlargement: true, fit: "inside" });
  const encoded = image[format](formats[format]);
  const { data, info } = await encoded.toBuffer({ resolveWithObject: true });
  const filename = `${safeStem(relativePath)}-w${info.width}-${digest(data, 12)}.${format}`;
  const outputPath = path.join(outputRoot, filename);
  if (!(await fileExists(outputPath))) await writeFile(outputPath, data);
  return {
    width: info.width,
    height: info.height,
    bytes: data.byteLength,
    src: publicUrlFor(outputPath),
  };
}

await mkdir(outputRoot, { recursive: true });
await mkdir(path.dirname(manifestPath), { recursive: true });

const previousManifest = await readPreviousManifest();
const sourceFiles = (await walk(publicRoot)).sort((a, b) => a.localeCompare(b));
const images = {};
let reusedCount = 0;
let generatedCount = 0;

for (const sourcePath of sourceFiles) {
  const relativePath = toPosixPath(path.relative(publicRoot, sourcePath));
  const sourceUrl = `/${relativePath}`;
  const sourceBuffer = await readFile(sourcePath);
  const sourceHash = digest(sourceBuffer);
  const previousEntry = previousManifest?.images?.[sourceUrl];

  if (await canReuse(previousEntry, sourceHash)) {
    images[sourceUrl] = previousEntry;
    reusedCount += Object.values(previousEntry.variants).flat().length;
    continue;
  }

  const metadata = await sharp(sourceBuffer, { animated: true }).metadata();
  const { width: sourceWidth, height: sourceHeight } = orientedDimensions(metadata);
  if (!sourceWidth || !sourceHeight || (metadata.pages || 1) > 1) continue;

  const sourceStat = await stat(sourcePath);
  const variants = { avif: [], webp: [] };
  for (const width of widthsFor(sourceWidth)) {
    for (const format of Object.keys(formats)) {
      variants[format].push(await encodeVariant({ sourcePath, relativePath, width, format }));
      generatedCount += 1;
    }
  }

  images[sourceUrl] = {
    pipelineVersion,
    sourceHash,
    source: {
      width: sourceWidth,
      height: sourceHeight,
      bytes: sourceStat.size,
      format: metadata.format,
    },
    variants,
  };
}

const expectedFiles = new Set(
  Object.values(images)
    .flatMap((entry) => Object.values(entry.variants).flat())
    .map((variant) => path.basename(variant.src)),
);
for (const outputFile of await readdir(outputRoot)) {
  if (!expectedFiles.has(outputFile)) await rm(path.join(outputRoot, outputFile), { force: true });
}

const manifest = {
  pipelineVersion,
  requestedWidths,
  supportingWidths,
  formats: Object.keys(formats),
  images,
};
const sourceSets = Object.fromEntries(
  Object.entries(images).map(([source, entry]) => [
    source,
    Object.fromEntries(
      Object.entries(entry.variants).map(([format, variants]) => [
        format,
        variants.map((variant) => [variant.width, variant.src]),
      ]),
    ),
  ]),
);
await writeFile(manifestTempPath, `${JSON.stringify(manifest, null, 2)}\n`);
await writeFile(sourceSetManifestTempPath, `${JSON.stringify(sourceSets)}\n`);
await rm(manifestPath, { force: true });
await rm(sourceSetManifestPath, { force: true });
await rename(manifestTempPath, manifestPath);
await rename(sourceSetManifestTempPath, sourceSetManifestPath);

console.log(
  `Responsive images ready: ${Object.keys(images).length} sources, ${generatedCount} generated variants, ${reusedCount} reused variants.`,
);
