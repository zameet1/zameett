import fs from "node:fs";
import path from "node:path";
import { POSTS } from "../src/app/blog/posts.js";
import { GIGS } from "../src/app/services/gigs.js";
import { SOLUTIONS } from "../src/app/solutions/solutions.js";
import { PRODUCTS } from "../src/app/shop/products.js";
import { ARTICLES } from "../src/app/blog/articles.js";
import { BLOG_TOPIC_HUBS } from "../src/app/blog/category.js";
import { POLICIES } from "../src/lib/policyContent.js";
import { PUBLIC_STATIC_ROUTES } from "../src/lib/seo.js";
import { SHOP_ENABLED } from "../src/lib/siteFlags.js";
import { ABAYA_CLUSTER_PAGES } from "../src/data/abayaCluster.js";

const base=[...PUBLIC_STATIC_ROUTES.map((route)=>route||"/"),...Object.keys(POLICIES).map((slug)=>`/${slug}`),"/sign-in","/account","/admin","/reset-password","/resources/fashion-development-brief-checklist.pdf"];
const routes=new Set([...base,...POSTS.map(p=>"/blog/"+p.slug),...BLOG_TOPIC_HUBS.map((hub)=>"/blog/topics/"+hub.slug),...GIGS.map(p=>"/services/"+p.slug),...SOLUTIONS.map(p=>"/solutions/"+p.slug),...PRODUCTS.map(p=>"/shop/"+p.slug)]);
const broken=[],missingImages=[],missingArticles=[],invalidRelatedLinks=[],invalidCommercialUpdatedDates=[];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(/\.(js|jsx)$/.test(e.name)){const s=fs.readFileSync(f,"utf8");for(const m of s.matchAll(/(?:href|serviceHref)\s*[:=]\s*"([^"]+)"/g)){const raw=m[1];if(!raw.startsWith("/")||raw.includes("$"+"{")||raw.startsWith("/api/"))continue;const clean=raw.split(/[?#]/)[0]||"/";if(!routes.has(clean)&&!clean.startsWith("/shop/")&&!clean.startsWith("/resources/"))broken.push([f,raw]);}}}}
walk("src");
for(const p of POSTS)if(!fs.existsSync(path.join("public",p.image)))missingImages.push([p.slug,p.image]);
for(const p of POSTS){
  if(!ARTICLES[p.slug])missingArticles.push(p.slug);
  for(const slug of p.related||[])if(!POSTS.some((candidate)=>candidate.slug===slug))invalidRelatedLinks.push([p.slug,slug]);
  for(const [,href] of ARTICLES[p.slug]?.resourceLinks||[]){const clean=href.split(/[?#]/)[0]||"/";if(!routes.has(clean)&&!clean.startsWith("/resources/"))invalidRelatedLinks.push([p.slug,href]);}
}
const today=new Date().toISOString().slice(0,10);
for(const [type,items] of [["service",GIGS],["solution",SOLUTIONS]]){
  for(const item of items){
    const value=item.updatedDate;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(value||"")||Number.isNaN(Date.parse(value+"T00:00:00Z"))||value>today){
      invalidCommercialUpdatedDates.push([type,item.slug,value||""]);
    }
  }
}
const duplicates=(key)=>Object.entries(POSTS.reduce((groups,post)=>{const value=(post[key]||"").trim().toLowerCase();if(value)(groups[value]??=[]).push(post.slug);return groups;},{})).filter(([,slugs])=>slugs.length>1);
const duplicateTitles=duplicates("title"),duplicateDescriptions=duplicates("description"),duplicatePrimaryKeywords=duplicates("primaryKeyword");

const indexableRoutes = new Set([
  ...PUBLIC_STATIC_ROUTES.filter((route) => (SHOP_ENABLED || route !== "/shop")).map((route) => route || "/"),
  ...Object.keys(POLICIES).map((slug) => `/${slug}`),
  ...POSTS.map((post) => `/blog/${post.slug}`),
  ...BLOG_TOPIC_HUBS.map((hub) => `/blog/topics/${hub.slug}`),
  ...GIGS.map((gig) => `/services/${gig.slug}`),
  ...SOLUTIONS.map((solution) => `/solutions/${solution.slug}`),
  ...(SHOP_ENABLED ? PRODUCTS.map((product) => `/shop/${product.slug}`) : []),
]);

function htmlRoute(file, root) {
  const relative = path.relative(root, file).replaceAll(path.sep, "/").replace(/\.html$/, "");
  return relative === "index" ? "/" : `/${relative}`;
}

function normalizeInternalHref(raw) {
  let href = raw.replaceAll("&amp;", "&");
  if (href.startsWith("https://zameett.com")) href = href.slice("https://zameett.com".length) || "/";
  if (!href.startsWith("/")) return null;
  const clean = href.split(/[?#]/)[0] || "/";
  return clean === "/" ? "/" : clean.replace(/\/+$/, "");
}

const builtRoot = path.join(".next", "server", "app");
const inboundByRoute = new Map([...indexableRoutes].map((route) => [route, new Set()]));
const builtHtmlFiles = [];
if (fs.existsSync(builtRoot)) {
  const collectHtml = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) collectHtml(file);
      else if (entry.name.endsWith(".html") && !entry.name.startsWith("_")) builtHtmlFiles.push(file);
    }
  };
  collectHtml(builtRoot);
  for (const file of builtHtmlFiles) {
    const sourceRoute = htmlRoute(file, builtRoot);
    const source = fs.readFileSync(file, "utf8");
    for (const match of source.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
      const target = normalizeInternalHref(match[1]);
      if (target && target !== sourceRoute && inboundByRoute.has(target)) inboundByRoute.get(target).add(sourceRoute);
    }
  }
}
const inboundCounts = [...inboundByRoute].map(([route, sources]) => ({ route, inboundPages: sources.size })).sort((a, b) => a.inboundPages - b.inboundPages || a.route.localeCompare(b.route));
const abayaClusterRoutes = new Set(ABAYA_CLUSTER_PAGES.map(({ path: route }) => route));
const inboundLinkIssues = builtHtmlFiles.length
  ? inboundCounts.filter((row) => row.inboundPages < (abayaClusterRoutes.has(row.route) ? 6 : 4))
  : [];
const abayaClusterInboundCounts = inboundCounts.filter((row) => abayaClusterRoutes.has(row.route));
const inboundAuditStatus = builtHtmlFiles.length ? "checked" : "skipped: run after next build";

console.log(JSON.stringify({routes:routes.size,blogPosts:POSTS.length,broken,missingImages,missingArticles,invalidRelatedLinks,invalidCommercialUpdatedDates,duplicateTitles,duplicateDescriptions,duplicatePrimaryKeywords,inboundAuditStatus,inboundCounts,abayaClusterInboundCounts,inboundLinkIssues},null,2));
if(broken.length||missingImages.length||missingArticles.length||invalidRelatedLinks.length||invalidCommercialUpdatedDates.length||duplicateTitles.length||duplicateDescriptions.length||duplicatePrimaryKeywords.length||inboundLinkIssues.length)process.exitCode=1;
