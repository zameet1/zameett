export const BLOG_TOPIC_HUBS = [
  {
    slug: "tech-packs",
    category: "Tech Packs & Fashion Development",
    cardLabel: "Tech Pack Library",
    cardDescription: "Specifications, technical flats, BOMs and controlled manufacturer handoffs.",
    title: "Tech Pack Guides for Clothing Brands",
    titleLead: "Tech pack guidance for ",
    titleAccent: "clearer garment development.",
    description: "Learn how tech packs, technical flats, measurements, BOMs, sample records and controlled manufacturer handoffs support clothing development.",
    featuredSlug: "what-is-a-tech-pack",
    serviceHref: "/services/fashion-tech-packs",
    serviceLabel: "Explore fashion tech pack services",
    serviceDescription: "Review Zameett's fashion design, technical-flat and production-ready tech-pack scope for one product or a collection.",
  },
  {
    slug: "abaya-modest-wear",
    category: "Modest Wear & Abaya Manufacturing",
    cardLabel: "Modest-Wear Studio",
    cardDescription: "Abaya development, materials, MOQ, embellishment and production decisions.",
    title: "Abaya & Modest-Wear Development Guides",
    titleLead: "Abaya and modest-wear guidance for ",
    titleAccent: "controlled development.",
    description: "Practical guides to abaya and modest-wear development, including fabrics, tech packs, sampling, MOQ, embellishment and production decisions.",
    featuredSlug: "private-label-abaya-manufacturing",
    serviceHref: "/services/clothing-manufacturing",
    serviceLabel: "Explore modest-wear development",
    serviceDescription: "Review Zameett's specialist modest-wear development, sampling and project-specific manufacturing support.",
  },
  {
    slug: "starting-a-fashion-brand",
    category: "Fashion Brand Development & Production",
    cardLabel: "Brand Development",
    cardDescription: "Collection planning, sampling, sourcing and production control for fashion brands.",
    title: "Starting a Fashion Brand: Development Guides",
    titleLead: "Fashion brand guidance for ",
    titleAccent: "better development decisions.",
    description: "Plan a fashion collection with practical guides to product briefs, sampling, sourcing, manufacturer enquiries and production management.",
    featuredSlug: "fashion-collection-development",
    serviceHref: "/services",
    serviceLabel: "Compare Zameett service routes",
    serviceDescription: "Compare design, tech-pack, sampling and reviewed production routes before sending a project brief.",
  },
  {
    slug: "textile-prints",
    category: "Textile & Print Design",
    cardLabel: "Textile Design",
    cardDescription: "Seamless repeats, placements, colourways and supplier-ready artwork preparation.",
    title: "Textile Print Design Guides",
    titleLead: "Textile print guidance for ",
    titleAccent: "supplier-ready artwork.",
    description: "Learn how seamless repeats, placement prints, colourways, file preparation, scale and supplier handoff work in textile print design.",
    featuredSlug: "seamless-repeat-pattern",
    serviceHref: "/services/custom-textile-patterns",
    serviceLabel: "Explore textile print design services",
    serviceDescription: "Review Zameett's original seamless-repeat, placement-artwork and colourway development scope.",
  },
];

export const BLOG_CLUSTERS = BLOG_TOPIC_HUBS.map((hub) => hub.category);

export function getBlogTopicHub(slug) {
  return BLOG_TOPIC_HUBS.find((hub) => hub.slug === slug);
}

export function getBlogTopicHubByCategory(category) {
  return BLOG_TOPIC_HUBS.find((hub) => hub.category === category);
}

export function postCategory(post) {
  if (post.category) return post.category;
  const value = (post.slug + " " + post.title).toLowerCase();
  if (value.includes("tech-pack") || value.includes("tech pack")) return BLOG_CLUSTERS[0];
  if (value.includes("abaya") || value.includes("modest") || value.includes("fabric-guide")) return BLOG_CLUSTERS[1];
  if (value.includes("textile") || value.includes("print") || value.includes("pattern")) return BLOG_CLUSTERS[3];
  return BLOG_CLUSTERS[2];
}
