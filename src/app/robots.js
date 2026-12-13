import {
  ALLOW_AI_TRAINING_CRAWLERS,
  AI_SEARCH_CRAWLERS,
  AI_TRAINING_CRAWLERS,
  PRIVATE_CRAWL_PATHS,
  SITE_URL,
} from "@/lib/seo";

function publicContentRule(userAgent) {
  return { userAgent, allow: "/", disallow: PRIVATE_CRAWL_PATHS };
}

function trainingCrawlerRule(userAgent) {
  return ALLOW_AI_TRAINING_CRAWLERS
    ? publicContentRule(userAgent)
    : { userAgent, disallow: "/" };
}

export default function robots() {
  return {
    rules: [
      publicContentRule("*"),
      ...AI_SEARCH_CRAWLERS.map(publicContentRule),
      ...AI_TRAINING_CRAWLERS.map(trainingCrawlerRule),
    ],
    sitemap: SITE_URL + "/sitemap.xml",
    host: SITE_URL,
  };
}
