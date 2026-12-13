import { POSTS } from "./blog/posts";
import { BLOG_TOPIC_HUBS, postCategory } from "./blog/category";
import { GIGS } from "./services/gigs";
import { PRODUCTS } from "./shop/products";
import { SOLUTIONS } from "./solutions/solutions";
import { POLICIES } from "@/lib/policyContent";
import { PUBLIC_STATIC_ROUTES, absoluteUrl } from "@/lib/seo";
import { SHOP_ENABLED } from "@/lib/siteFlags";

const STATIC_ROUTE_IMAGES = {
  "": ["/images/21.jpeg"],
  "/about": ["/images/30.jpeg", "/images/14.jpeg"],
  "/portfolio": ["/images/01.jpeg", "/images/02.jpeg", "/images/03.jpeg"],
  "/portfolio/tala-mahj": ["/portfolio/tala-mahj/tala-christmas-mahjong-mat.webp"],
  "/resources/abaya-measurement-spec-template": ["/images/techpack.jpeg"],
  "/services": ["/services/abaya-1.jpeg"],
};

function imageUrls(images = []) {
  return [...new Set(images.filter(Boolean))].map(absoluteUrl);
}

function entry(path, { lastModified, changeFrequency, priority, images }) {
  return {
    url: absoluteUrl(path || "/"),
    ...(lastModified ? { lastModified } : {}),
    ...(changeFrequency ? { changeFrequency } : {}),
    ...(typeof priority === "number" ? { priority } : {}),
    ...(images?.length ? { images: imageUrls(images) } : {}),
  };
}
export default function sitemap() {
  const checklistUpdated = "2026-11-21";
  const abayaTemplateUpdated = "2026-12-13";
  const talaPortfolioUpdated = "2026-10-29";
  const entries = [
    ...PUBLIC_STATIC_ROUTES.filter((route) => SHOP_ENABLED || route !== "/shop").map((route) => entry(route, {
      ...(route === "/resources/fashion-development-brief-checklist" ? { lastModified: checklistUpdated } : {}),
      ...(route === "/resources/abaya-measurement-spec-template" ? { lastModified: abayaTemplateUpdated } : {}),
      ...(route === "/portfolio/tala-mahj" ? { lastModified: talaPortfolioUpdated } : {}),
      ...(STATIC_ROUTE_IMAGES[route] ? { images: STATIC_ROUTE_IMAGES[route] } : {}),
      changeFrequency: route === "/blog" ? "weekly" : "monthly",
      priority: route === "" ? 1 : ["/services","/portfolio","/contact","/pricing"].includes(route) ? 0.9 : route === "/portfolio/tala-mahj" ? 0.8 : 0.7,
    })),
    ...Object.keys(POLICIES).map((slug) => entry("/" + slug, { changeFrequency: "yearly", priority: 0.4 })),
    ...GIGS.map((gig) => entry("/services/" + gig.slug, { lastModified: gig.updatedDate, changeFrequency: "monthly", priority: 0.8, images: [gig.cover, ...(gig.gallery || [])] })),
    ...SOLUTIONS.map((solution) => entry("/solutions/" + solution.slug, { lastModified: solution.updatedDate, changeFrequency: "monthly", priority: 0.8, images: [solution.cover, ...(solution.gallery || [])] })),
    ...(SHOP_ENABLED ? PRODUCTS.map((product) => entry("/shop/" + product.slug, { changeFrequency: "monthly", priority: 0.7 })) : []),
    ...BLOG_TOPIC_HUBS.map((hub) => {
      const topicPosts = POSTS.filter((post) => postCategory(post) === hub.category);
      const featuredPost = topicPosts.find((post) => post.slug === hub.featuredSlug) || topicPosts[0];
      const lastModified = topicPosts
        .map((post) => post.updatedDate || post.date)
        .filter(Boolean)
        .sort()
        .at(-1);
      return entry("/blog/topics/" + hub.slug, {
        lastModified,
        changeFrequency: "monthly",
        priority: 0.65,
        images: [featuredPost?.image],
      });
    }),
    ...POSTS.map((post) => entry("/blog/" + post.slug, { lastModified: post.updatedDate || post.date, changeFrequency: "monthly", priority: 0.6, images: [post.image] })),
  ];
  return [...new Map(entries.map((item) => [item.url, item])).values()];
}
