import { ABAYA_CLUSTER_PATHS, ABAYA_TEMPLATE_PATH } from "../data/abayaCluster.js";

const TECH_PACK_GUIDES = new Set(["/blog/how-to-create-a-tech-pack", "/blog/tech-pack-example"]);

// Only known public paths may be included in a brief or a conversion event.
export function briefSourceGroup(path) {
  if (ABAYA_CLUSTER_PATHS.has(path)) return "abaya_cluster";
  if (path === "/portfolio" || path === "/portfolio/tala-mahj") return "portfolio";
  if (TECH_PACK_GUIDES.has(path) || path === "/services/fashion-tech-packs") return "fashion_tech_packs";
  return "";
}

export function contactHrefWithSource(href, pagePath, serviceHref) {
  if (!briefSourceGroup(pagePath) || !/^\/contact(?:[?#]|$)/.test(href)) return href;
  const url = new URL(href, "https://zameett.com");
  const serviceSlug = serviceHref?.match(/^\/(?:services|solutions)\/([^/?#]+)/)?.[1];
  if (serviceSlug && !url.searchParams.has("service") && !url.searchParams.has("package")) {
    url.searchParams.set("service", serviceSlug);
  }
  url.searchParams.set("source_page", pagePath);
  return `${url.pathname}${url.search}${url.hash}`;
}

export function briefHref(path) {
  let service = path.match(/^\/(?:services|solutions)\/([a-z0-9-]+)\/?$/)?.[1];
  if (TECH_PACK_GUIDES.has(path)) service = "fashion-tech-packs";
  if (path === ABAYA_TEMPLATE_PATH) service = "abaya-tech-pack-designer";
  if (path === "/portfolio/tala-mahj") service = "custom-textile-patterns";
  if (!service) return "/contact#get-in-touch";

  const anchor = service === "fashion-tech-packs" ? "project-brief-form" : "get-in-touch";
  return contactHrefWithSource(`/contact?service=${service}#${anchor}`, path);
}
