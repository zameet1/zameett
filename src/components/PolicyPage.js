import Link from "next/link";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const RELATED_POLICIES = {
  "refund-cancellation": [["Revision Policy", "/revision-policy"], ["Sampling Policy", "/sampling-policy"], ["Manufacturing Terms", "/manufacturing-terms"]],
  "digital-product-refund": [["Digital Product Licence", "/digital-product-licence"], ["Refund & Cancellation Policy", "/refund-cancellation"], ["Intellectual Property Policy", "/intellectual-property"]],
  "digital-product-licence": [["Digital Product Refund Policy", "/digital-product-refund"], ["Intellectual Property Policy", "/intellectual-property"], ["Website Disclaimer", "/disclaimer"]],
  "shipping-delivery": [["Manufacturing Terms", "/manufacturing-terms"], ["Sampling Policy", "/sampling-policy"], ["Refund & Cancellation Policy", "/refund-cancellation"]],
  "manufacturing-terms": [["Sampling Policy", "/sampling-policy"], ["Shipping & Delivery Policy", "/shipping-delivery"], ["Revision Policy", "/revision-policy"]],
  "sampling-policy": [["Manufacturing Terms", "/manufacturing-terms"], ["Revision Policy", "/revision-policy"], ["Shipping & Delivery Policy", "/shipping-delivery"]],
  "revision-policy": [["Refund & Cancellation Policy", "/refund-cancellation"], ["Sampling Policy", "/sampling-policy"], ["Intellectual Property Policy", "/intellectual-property"]],
  "intellectual-property": [["Digital Product Licence", "/digital-product-licence"], ["Revision Policy", "/revision-policy"], ["Website Disclaimer", "/disclaimer"]],
  "cookie-policy": [["Privacy Policy", "/privacy"], ["Website Disclaimer", "/disclaimer"], ["Terms of Service", "/terms"]],
  disclaimer: [["Intellectual Property Policy", "/intellectual-property"], ["Cookie Policy", "/cookie-policy"], ["Terms of Service", "/terms"]],
};

export default function PolicyPage({ slug, title, accent, intro, sections, updated = "July 30, 2026" }) {
  const related = RELATED_POLICIES[slug] || [];
  return <><BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Policies", path: "/legal" }, { name: title, path: `/${slug}` }]} /><main><header className="page-hero legal-hero"><div className="inner"><p className="crumb"><Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/legal">Policies</Link> &nbsp;/&nbsp; {title}</p><h1>{title.split(" ").slice(0,-1).join(" ")} <em>{accent || title.split(" ").slice(-1)}</em></h1><p>Last updated: {updated}</p></div></header><section className="services legal-page"><div className="inner legal-content"><p className="s-body legal-intro">{intro}</p>{sections.map((section) => <section key={section.title} className="legal-section"><h2 className="s-title">{section.title}</h2>{section.paragraphs?.map((text) => <p className="s-body" key={text}>{text}</p>)}{section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}<aside className="legal-review-note"><strong>Important:</strong> These website policies provide general operating terms. A signed quotation, statement of work, purchase order or project agreement may add or replace project-specific terms. Obtain independent legal advice before relying on these terms for a particular transaction.</aside>{related.length > 0 && <nav className="legal-review-note" aria-label="Related policies"><strong>Related policies:</strong> {related.map(([label, href], index) => <span key={href}>{index > 0 ? " · " : " "}<Link href={href}>{label}</Link></span>)}</nav>}<p className="legal-contact">Questions? Email <a href="mailto:hello@zameett.com">hello@zameett.com</a>.</p></div></section></main><Footer /></>;
}
