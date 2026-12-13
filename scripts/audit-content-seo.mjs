import fs from "node:fs";
import path from "node:path";
import { ARTICLES } from "../src/app/blog/articles.js";
import { POSTS } from "../src/app/blog/posts.js";
import { SEO_POSTS } from "../src/app/blog/seo-posts.js";
import { postCategory } from "../src/app/blog/category.js";
import { getBlogEvidence } from "../src/app/blog/evidence.js";
import { ABAYA_FACTS } from "../src/data/abayaFacts.js";

const redirectedSlugs = new Set(["garment-sampling-process-modest-fashion"]);
const targetSlugs = new Set(SEO_POSTS.map((post) => post.slug));
const words = (value) => (JSON.stringify(value).match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) || []).length;
const duplicates = (key) => Object.entries(POSTS.reduce((groups, post) => {
  const value = post[key]?.toLowerCase().trim();
  if (value) (groups[value] ??= []).push(post.slug);
  return groups;
}, {})).filter(([, slugs]) => slugs.length > 1);

const issues = [];
const warnings = [];
const abayaFactFields = [
  ["asOf", ABAYA_FACTS.asOf],
  ["location", ABAYA_FACTS.location],
  ["garmentTypes", ABAYA_FACTS.garmentTypes],
  ["fabrics", ABAYA_FACTS.fabrics],
  ["sizeRange", ABAYA_FACTS.sizeRange],
  ["moq.perStyle", ABAYA_FACTS.moq?.perStyle],
  ["moq.perColour", ABAYA_FACTS.moq?.perColour],
  ["moq.notes", ABAYA_FACTS.moq?.notes],
  ["sampling.feeFromUsd", ABAYA_FACTS.sampling?.feeFromUsd],
  ["sampling.feeToUsd", ABAYA_FACTS.sampling?.feeToUsd],
  ["sampling.leadTimeDays", ABAYA_FACTS.sampling?.leadTimeDays],
  ["sampling.creditedAgainstBulk", ABAYA_FACTS.sampling?.creditedAgainstBulk],
  ["bulkLeadTimeWeeks.from", ABAYA_FACTS.bulkLeadTimeWeeks?.from],
  ["bulkLeadTimeWeeks.to", ABAYA_FACTS.bulkLeadTimeWeeks?.to],
  ["unitCostExamples", ABAYA_FACTS.unitCostExamples],
  ["shipping", ABAYA_FACTS.shipping],
  ["paymentTerms", ABAYA_FACTS.paymentTerms],
  ["techPack.pagesTypical", ABAYA_FACTS.techPack?.pagesTypical],
  ["techPack.fileFormats", ABAYA_FACTS.techPack?.fileFormats],
  ["techPack.turnaroundDays", ABAYA_FACTS.techPack?.turnaroundDays],
  ["techPack.revisionsIncluded", ABAYA_FACTS.techPack?.revisionsIncluded],
  ["publishableAssets", ABAYA_FACTS.publishableAssets],
];
const nullAbayaFactFields = abayaFactFields
  .filter(([, value]) => value === null || value === undefined)
  .map(([field]) => field);
for (const field of nullAbayaFactFields) warnings.push(`abayaFacts.${field}: TODO(owner) value is null`);

const rows = POSTS.map((post) => {
  const article = ARTICLES[post.slug];
  const category = postCategory(post);
  const evidence = getBlogEvidence(post, category);
  const socialImage = `/blog/${post.slug}/opengraph-image`;
  const wordCount = article ? words(article) : 0;
  if (!article) issues.push(`${post.slug}: missing article body`);
  if (targetSlugs.has(post.slug) && wordCount < 450) issues.push(`${post.slug}: target article body below 450 words (${wordCount} words)`);
  if (!post.primaryKeyword) issues.push(`${post.slug}: missing distinct primary keyword`);
  if (targetSlugs.has(post.slug) && !post.searchIntent) issues.push(`${post.slug}: missing distinct search intent`);
  if (post.title.length > 65) issues.push(`${post.slug}: long title (${post.title.length} characters)`);
  if (post.description.length < 120 || post.description.length > 165) issues.push(`${post.slug}: description length ${post.description.length}`);
  for (const slug of post.related || []) {
    if (redirectedSlugs.has(slug)) issues.push(`${post.slug}: internal link uses redirected slug ${slug}`);
    else if (!POSTS.some((candidate) => candidate.slug === slug)) issues.push(`${post.slug}: related slug not found ${slug}`);
  }
  if (evidence.figure && !fs.existsSync(path.join("public", evidence.figure.src))) {
    issues.push(`${post.slug}: evidence figure not found ${evidence.figure.src}`);
  }
  if (!evidence.figure) warnings.push(`${post.slug}: no topic-specific in-body figure; ${evidence.assetTodo}`);
  if (!evidence.sources.length) warnings.push(`${post.slug}: no authoritative outbound source links`);
  if (evidence.heroReview !== "reviewed") warnings.push(`${post.slug}: hero needs owner-supplied evidence; ${evidence.assetTodo}`);
  if (!evidence.practice) warnings.push(`${post.slug}: no verified category case study; ${evidence.caseStudyTodo}`);
  return {
    slug: post.slug,
    category,
    primaryKeyword: post.primaryKeyword || "legacy article",
    words: wordCount,
    titleLength: post.title.length,
    descriptionLength: post.description.length,
    heroImage: post.image,
    heroReview: evidence.heroReview,
    bodyFigures: evidence.figure ? 1 : 0,
    externalSources: evidence.sources.length,
    socialImage,
    assetTodo: evidence.assetTodo,
    caseStudy: evidence.practice?.href || null,
    caseStudyTodo: evidence.caseStudyTodo,
  };
});

const activeSlugs = new Set(POSTS.map((post) => post.slug));
const orphanBodies = Object.keys(ARTICLES).filter((slug) => !activeSlugs.has(slug) && !redirectedSlugs.has(slug));
if (orphanBodies.length) issues.push(`orphan article bodies: ${orphanBodies.join(", ")}`);
for (const [title, slugs] of duplicates("title")) issues.push(`duplicate title "${title}": ${slugs.join(", ")}`);
for (const [keyword, slugs] of duplicates("primaryKeyword")) issues.push(`duplicate primary keyword "${keyword}": ${slugs.join(", ")}`);
for (const [intent, slugs] of duplicates("searchIntent")) issues.push(`duplicate search intent "${intent}": ${slugs.join(", ")}`);

const reusedHeroImages = Object.entries(rows.reduce((groups, row) => {
  (groups[row.heroImage] ??= []).push(row.slug);
  return groups;
}, {})).filter(([, slugs]) => slugs.length > 1);
for (const [image, slugs] of reusedHeroImages) warnings.push(`hero image reused ${image}: ${slugs.join(", ")}`);

const duplicateSocialImages = Object.entries(rows.reduce((groups, row) => {
  (groups[row.socialImage] ??= []).push(row.slug);
  return groups;
}, {})).filter(([, slugs]) => slugs.length > 1);
for (const [image, slugs] of duplicateSocialImages) issues.push(`social/schema image is not unique ${image}: ${slugs.join(", ")}`);

console.log(JSON.stringify({
  posts: POSTS.length,
  targetArticles: targetSlugs.size,
  rows,
  reusedHeroImages,
  nullAbayaFactFields,
  warnings,
  issues,
}, null, 2));
if (issues.length) process.exitCode = 1;
