import { ABAYA_CLUSTER_PATHS, ABAYA_TEMPLATE_PATH } from "../data/abayaCluster.js";

// Only known public paths may be included in a brief or a conversion event.
export function briefSourceGroup(path) {
  if (ABAYA_CLUSTER_PATHS.has(path)) return "abaya_cluster";
  if (path === "/portfolio/tala-mahj") return "portfolio";
  return "";
}

export function briefHref(path) {
  let service = path.match(/^\/(?:services|solutions)\/([a-z0-9-]+)\/?$/)?.[1];
  if (path === ABAYA_TEMPLATE_PATH) service = "abaya-tech-pack-designer";
  if (path === "/portfolio/tala-mahj") service = "custom-textile-patterns";
  if (!service) return "/contact#get-in-touch";

  const source = briefSourceGroup(path) ? `&source_page=${encodeURIComponent(path)}` : "";
  return `/contact?service=${service}${source}#get-in-touch`;
}
