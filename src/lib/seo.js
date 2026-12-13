export const SITE_NAME = "Zameett";
export const SITE_LEGAL_NAME = "Zameett Pvt Ltd";
export const SITE_URL = "https://zameett.com";
export const SITE_DESCRIPTION = "Zameett is a Pakistan-based fashion design and product-development studio providing original fashion concepts, technical flats, production-ready tech packs, textile print design, and specialist modest-wear development support for brands worldwide.";
export const DEFAULT_SOCIAL_IMAGE = { url: "/services/abaya-1.jpeg", width: 1600, height: 1132, alt: "Zameett fashion design and product-development work" };
export const VERIFIED_SOCIAL_PROFILES = ["https://www.instagram.com/zameett_","https://www.pinterest.com/zameett/"];
// TODO(owner): add Fiverr profile URLs only after confirming they are official, public Zameett business profiles.
export const PUBLIC_STATIC_ROUTES = ["","/about","/about/founders","/services","/how-it-works","/pricing","/supply-chain","/portfolio","/portfolio/tala-mahj","/shop","/contact","/faq","/blog","/resources/fashion-development-brief-checklist","/resources/abaya-measurement-spec-template","/privacy","/terms","/legal"];
export const PRIVATE_CRAWL_PATHS = ["/api/","/account","/admin","/auth/","/reset-password","/sign-in","/shop/success","/shop/*/checkout"];
// These explicit groups make the site's public-content policy easy to audit.
// Set this to false if Zameett later decides to block model-training crawlers;
// search and user-requested answer crawlers remain allowed either way.
export const ALLOW_AI_TRAINING_CRAWLERS = true;
export const AI_SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "OAI-AdsBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
];
export const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
];
export const ORGANIZATION_ID = SITE_URL + "/#organization";
export const WEBSITE_ID = SITE_URL + "/#website";
export const AHAD_MUBASHIR_ID = SITE_URL + "/about/founders#ahad-mubashir";
export const ZAMEET_MUBASHIR_ID = SITE_URL + "/about/founders#zameet-mubashir";

const ORGANIZATION_KNOWS_ABOUT = [
  "Fashion design",
  "Fashion technical drawings",
  "Fashion tech packs",
  "Textile print design",
  "Garment sampling",
  "Modest-wear product development",
  "Abaya product development",
  "Fashion production management",
];

const SERVICE_CATALOG = [
  ["Fashion design and tech pack services", "/services/fashion-tech-packs"],
  ["Custom textile print design", "/services/custom-textile-patterns"],
  ["Garment sampling and fitting support", "/solutions/fashion-sampling-services"],
  ["Modest-wear product development and manufacturing support", "/services/clothing-manufacturing"],
];

export function absoluteUrl(path = "/") {
  if (path instanceof URL) return path.toString();
  const value = typeof path === "string" && path.trim() ? path.trim() : "/";
  return new URL(value.startsWith("//") ? "/" : value, SITE_URL + "/").toString();
}
export function canonicalUrl(path = "/") {
  const url = new URL(absoluteUrl(path));
  if (url.origin !== SITE_URL) return SITE_URL + "/";
  url.search = "";
  url.hash = "";
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
  return url.toString();
}
export function createPageMetadata({ title, description = SITE_DESCRIPTION, path = "/", image = DEFAULT_SOCIAL_IMAGE, type = "website", noIndex = false } = {}) {
  const canonical = canonicalUrl(path);
  const socialImage = typeof image === "string" ? { ...DEFAULT_SOCIAL_IMAGE, url: image } : image;
  const imageUrl = absoluteUrl(socialImage.url);
  const socialTitle = title?.includes(SITE_NAME) ? title : title + " | " + SITE_NAME;
  return {
    title, description, alternates: { canonical },
    openGraph: { type, url: canonical, siteName: SITE_NAME, title: socialTitle, description, images: [{ url: imageUrl, width: socialImage.width, height: socialImage.height, alt: socialImage.alt || socialTitle }] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [{ url: imageUrl, alt: socialImage.alt || socialTitle }] },
    robots: noIndex ? { index: false, follow: false, nocache: true } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  };
}
export function createSiteIdentitySchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        legalName: SITE_LEGAL_NAME,
        alternateName: "Zameett Fashion Development",
        url: SITE_URL + "/",
        description: SITE_DESCRIPTION,
        logo: {
          "@type": "ImageObject",
          "@id": SITE_URL + "/#logo",
          url: absoluteUrl("/icon.png"),
          contentUrl: absoluteUrl("/icon.png"),
          width: 512,
          height: 512,
          caption: SITE_NAME,
        },
        image: absoluteUrl(DEFAULT_SOCIAL_IMAGE.url),
        email: "hello@zameett.com",
        areaServed: "Worldwide",
        address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support and sales", email: "hello@zameett.com" },
        founder: [{ "@id": AHAD_MUBASHIR_ID }, { "@id": ZAMEET_MUBASHIR_ID }],
        slogan: "Fashion Design & Tech Packs. Build Your Collection With Clarity.",
        knowsAbout: ORGANIZATION_KNOWS_ABOUT,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Zameett fashion development services",
          itemListElement: SERVICE_CATALOG.map(([name, path]) => ({
            "@type": "Offer",
            url: canonicalUrl(path),
            itemOffered: {
              "@type": "Service",
              "@id": canonicalUrl(path) + "#service",
              name,
              url: canonicalUrl(path),
              provider: { "@id": ORGANIZATION_ID },
            },
          })),
        },
        sameAs: VERIFIED_SOCIAL_PROFILES,
      },
      { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE_URL + "/", name: SITE_NAME, alternateName: ["Zameett Fashion Development","zameett.com"], description: SITE_DESCRIPTION, publisher: { "@id": ORGANIZATION_ID }, inLanguage: "en-GB" },
    ],
  };
}
export function createBreadcrumbSchema(items) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(({ name, path }, index) => ({ "@type": "ListItem", position: index + 1, name, item: canonicalUrl(path) })) };
}
