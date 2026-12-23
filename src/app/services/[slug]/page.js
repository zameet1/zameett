import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import GigGallery from "@/components/GigGallery";
import ServicePricingHighlight from "@/components/ServicePricingHighlight";
import TechPackServiceExperience, { TECH_PACK_FAQS } from "@/components/TechPackServiceExperience";
import ModestWearDevelopment, { MODEST_WEAR_FAQS } from "@/components/ModestWearDevelopment";
import TextilePatternDevelopment, { TEXTILE_PATTERN_FAQS } from "@/components/TextilePatternDevelopment";
import { ORGANIZATION_ID, createPageMetadata } from "@/lib/seo";
import { getPackagesByCategory } from "@/data/pricing";
import { GIGS, getGig } from "../gigs";
import styles from "../services.module.css";

export const dynamicParams = false;

const siteUrl = "https://zameett.com";

export function generateStaticParams() {
  return GIGS.map((gig) => ({ slug: gig.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const gig = getGig(slug);
  if (!gig) return {};
  return createPageMetadata({
    title: gig.title,
    description: gig.metaDescription || gig.tagline,
    path: "/services/" + gig.slug,
    image: { url: gig.cover, width: 1600, height: 1132, alt: gig.galleryAlts?.[0] || gig.title },
  });
}

export default async function GigPage({ params }) {
  const { slug } = await params;
  const gig = getGig(slug);
  if (!gig) notFound();

  const category = gig.slug === "fashion-tech-packs" ? "design-techpack" : gig.slug === "custom-textile-patterns" ? "custom-print" : null;
  const packages = category ? getPackagesByCategory(category) : [];
  const startingPrice = packages.length ? Math.min(...packages.map((item) => item.price)) : null;
  const serviceKeyFacts = [
    ["Deliverables", gig.list.slice(0, 3).join(" · ")],
    ["File formats", gig.slug === "fashion-tech-packs" ? "Final PDF; editable source files where listed" : gig.slug === "custom-textile-patterns" ? "Production exports and layered source files where listed" : "Project and approval records named in the proposal"],
    ["Revisions", packages.length ? [...new Set(packages.map((item) => item.revisions))].join(" · ") : "Defined in the written project proposal"],
    ["Timeline", packages.length ? [...new Set(packages.map((item) => item.delivery))].join(" · ") : "Project-specific after product and supplier review"],
    ["Starting price", startingPrice !== null ? `$${startingPrice} USD` : "Project-specific quotation"],
    ["Production MOQ", gig.slug === "clothing-manufacturing" ? "Project-specific by product and supplier route" : "Separate if physical production is requested"],
    ["Delivery reach", gig.slug === "clothing-manufacturing" ? "Shipping route confirmed for product and destination" : "Digital handoff for UK and worldwide projects"],
  ];
  const contactAnchor = gig.slug === "fashion-tech-packs" ? "project-brief-form" : "get-in-touch";
  const learningLinks = {
    "fashion-tech-packs": [
      ["Prepare a supplier handoff brief", "/resources/fashion-development-brief-checklist#manufacturer-handoff"],
      ["What is a tech pack?", "/blog/what-is-a-tech-pack"],
      ["Create a clothing tech pack in 12 steps", "/blog/how-to-create-a-tech-pack"],
      ["How much does a tech pack cost?", "/blog/tech-pack-cost"],
      ["Understand the fashion BOM", "/blog/bill-of-materials-fashion"],
      ["Avoid tech-pack mistakes that delay production", "/blog/tech-pack-mistakes-delay-production"],
      ["Compare a reusable editable template", "/solutions/editable-fashion-tech-pack-template"],
    ],
    "custom-textile-patterns": [
      ["What is a seamless repeat pattern?", "/blog/seamless-repeat-pattern"],
      ["Placement print vs all-over print", "/blog/placement-print-vs-all-over-print"],
      ["Prepare textile artwork for production", "/blog/prepare-textile-print-for-production"],
    ],
    "clothing-manufacturing": [
      ["Prepare manufacturer handoff details", "/resources/fashion-development-brief-checklist#manufacturer-handoff"],
      ["Private-label abaya manufacturing guide", "/blog/private-label-abaya-manufacturing"],
      ["How to compare modest-fashion manufacturers", "/blog/modest-fashion-manufacturer-pakistan"],
      ["How abaya MOQ works", "/blog/abaya-manufacturer-moq"],
      ["Embroidered and beaded abaya production", "/blog/embroidered-abaya-manufacturing"],
      ["Understand the full abaya manufacturing process", "/blog/complete-abaya-manufacturing-process"],
      ["Plan the right garment sample stages", "/solutions/fashion-sampling-services"],
      ["Review project-specific low-MOQ feasibility", "/solutions/low-moq-clothing-manufacturer-pakistan"],
      ["Explore fashion production management", "/solutions/fashion-production-management"],
    ],
  }[gig.slug] || [];
  const visibleFaqs = gig.slug === "clothing-manufacturing" ? MODEST_WEAR_FAQS : gig.slug === "custom-textile-patterns" ? TEXTILE_PATTERN_FAQS : TECH_PACK_FAQS;
  const policyLinks = {
    "fashion-tech-packs": [
      ["How included revisions and scope changes work", "/revision-policy"],
      ["Ownership, licensing and portfolio permission", "/intellectual-property"],
      ["Refund and cancellation terms", "/refund-cancellation"],
    ],
    "custom-textile-patterns": [
      ["How included revisions and scope changes work", "/revision-policy"],
      ["Artwork ownership and third-party material responsibilities", "/intellectual-property"],
      ["Refund and cancellation terms", "/refund-cancellation"],
    ],
    "clothing-manufacturing": [
      ["Sample scope, feedback and approval terms", "/sampling-policy"],
      ["Project-specific manufacturing terms", "/manufacturing-terms"],
      ["Shipping, customs and delivery responsibilities", "/shipping-delivery"],
      ["Refund and cancellation terms", "/refund-cancellation"],
    ],
  }[gig.slug] || [];
  const pageUrl = siteUrl + "/services/" + gig.slug;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": pageUrl + "#service",
    name: gig.title,
    description: gig.metaDescription || gig.tagline,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
    serviceType: gig.slug === "clothing-manufacturing" ? "Modest wear product development, sampling and manufacturing support" : gig.slug === "custom-textile-patterns" ? "Custom textile pattern design, seamless repeats and placement artwork" : "Fashion tech pack design and apparel technical development",
    image: siteUrl + gig.cover,
    ...(packages.length ? {
      offers: packages.map((item) => ({
        "@type": "Offer",
        price: item.price,
        priceCurrency: "USD",
        url: `${siteUrl}/pricing#package-${item.slug}`,
        itemOffered: { "@type": "Service", name: item.name, description: item.subtitle },
      })),
    } : {}),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: siteUrl + "/services" },
      { "@type": "ListItem", position: 3, name: gig.title, item: pageUrl },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: visibleFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const serviceActions = (
    <div className="gig-actions">
      <Link href={`/contact?service=${gig.slug}#${contactAnchor}`} className="btn btn-burg">Send Enquiry <span aria-hidden="true">&rarr;</span></Link>
      {gig.slug === "clothing-manufacturing" && <a href="#modest-wear-development" className="btn btn-outline">Explore Development Route</a>}
      {startingPrice !== null && <a href="#service-packages" className="btn btn-outline">{"View Packages From $" + startingPrice}</a>}
      {gig.pdf && <a href={gig.pdf} target="_blank" rel="noopener noreferrer" className="btn btn-outline">View Portfolio PDF</a>}
    </div>
  );
  const serviceInfo = (
    <div className="gig-info">
      <p className="s-tag">Featured Service</p>
      <h1 className="gig-title">{gig.title}</h1>
      <p className="gig-tagline" id="service-answer">
        {gig.tagline}{" "}
        {startingPrice !== null
          ? `Published packages start at $${startingPrice} USD, with deliverables, revisions and the package-specific schedule confirmed before payment.`
          : "Deliverables, timing, price and any physical-production MOQ are confirmed for the reviewed project before payment."}
      </p>
      {startingPrice !== null && (
        <div className={styles.detailPriceSignal} aria-label="Published package summary">
          <div><span>Packages from</span><strong>{"$" + startingPrice + " USD"}</strong></div>
          <div><span>Package choices</span><strong>{packages.length} clear scopes</strong></div>
          <div><span>Pricing</span><strong>Confirmed before payment</strong></div>
        </div>
      )}
      {gig.slug === "fashion-tech-packs" && (
        <>
          {serviceActions}
          <p className={styles.detailExample}>
            <a href="#tech-pack-quote-brief">See what to send for a quote</a>. You can also{" "}
            <Link href="/blog/tech-pack-example" prefetch={false}>see a worked tech pack example</Link>{" "}
            based on a fictional overshirt.
          </p>
        </>
      )}
      <ul className="gig-highlights">{gig.list.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul>
      {gig.slug !== "fashion-tech-packs" && serviceActions}
      {gig.slug === "clothing-manufacturing" && (
        <p className={styles.detailExample}>
          Start with your styles, estimated quantities and delivery destination.{" "}
          <a href="#manufacturing-quote-brief">See what to include for a quote</a>.
        </p>
      )}
      {gig.pdf && <a className="gig-pdf-dl" href={gig.pdf} download>&#8681; Download portfolio (PDF)</a>}
    </div>
  );

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <main>
        <section className={`gig-detail premium-detail-page${gig.slug === "clothing-manufacturing" ? " modest-wear-detail-page" : gig.slug === "custom-textile-patterns" ? " textile-pattern-detail-page" : gig.slug === "fashion-tech-packs" ? " tech-pack-detail-page" : ""}`} id="service-details">
          <div className="inner">
            <p className="crumb"><Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/services">Services</Link> &nbsp;/&nbsp; {gig.short}</p>
            <div className="gig-top reveal">
              {gig.slug === "fashion-tech-packs" && serviceInfo}
              <GigGallery
                images={gig.gallery}
                thumbnails={gig.thumbnails}
                alt={gig.title}
                imageAlts={gig.galleryAlts}
              />
              {gig.slug !== "fashion-tech-packs" && serviceInfo}
            </div>
            <dl className={`${styles.detailFacts} reveal`} aria-label={`${gig.short} key facts`}>
              {serviceKeyFacts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            {gig.slug === "fashion-tech-packs" && <TechPackServiceExperience />}
            <div className="gig-body">
              <div className="gig-desc reveal">
                {gig.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <h2>{gig.listTitle}</h2>
                <ul className="gig-list">{gig.list.map((item) => <li key={item}>{item}</li>)}</ul>
                <h2>{gig.whyTitle}</h2>
                <ul className="gig-list">{gig.why.map((item) => <li key={item}>{item}</li>)}</ul>
                <p className="gig-note">{gig.note}</p>
                <Link href={`/contact?service=${gig.slug}#${contactAnchor}`} className="btn btn-gold gig-cta">Start Your Project <span aria-hidden="true">&rarr;</span></Link>
              </div>
            </div>
          </div>
        </section>

        {gig.slug === "clothing-manufacturing" && <ModestWearDevelopment />}
        {gig.slug === "custom-textile-patterns" && <TextilePatternDevelopment />}

        <ServicePricingHighlight
          packages={packages}
          sectionId="service-packages"
          eyebrow={packages.length ? "Published Service Packages" : "Project-Specific Pricing"}
          title={packages.length ? `Choose the right ${gig.short.toLowerCase()} scope.` : "Review the product before pricing production."}
          description={packages.length ? "See the price, key outputs, delivery and revision scope together. Your brief is reviewed before payment." : "Sampling and manufacturing costs depend on the actual garment, materials, quantity, embellishment, packaging and destination."}
          quoteHref={`/contact?service=${gig.slug}#get-in-touch`}
          customTitle="Modest-wear sampling and manufacturing quote"
          customDescription="We confirm capability, workable MOQ, sample route, materials, production checkpoints and delivery assumptions for the actual project."
        />
        <section className="service-learning-section" aria-labelledby="service-learning-title">
          <div className="inner">
            <div className="svc-head reveal"><div><p className="s-tag">Learn Before You Brief</p><h2 className="s-title" id="service-learning-title">Useful guides for a <em>clearer project.</em></h2></div><p className="s-body">Understand the decisions, files and supplier questions behind this service before requesting a scope.</p></div>
            <div className="service-learning-grid">{learningLinks.map(([label, href]) => <Link className="reveal" key={href} href={href}>{label}<span aria-hidden="true">&rarr;</span></Link>)}</div>
            {policyLinks.length > 0 && <>
              <div className="svc-head reveal"><div><p className="s-tag">Project Terms</p><h2 className="s-title">Review the policies that <em>apply to this route.</em></h2></div><p className="s-body">The written proposal confirms which terms and supplier responsibilities apply to the reviewed project.</p></div>
              <div className="service-learning-grid">{policyLinks.map(([label, href]) => <Link className="reveal" key={href} href={href}>{label}<span aria-hidden="true">&rarr;</span></Link>)}</div>
            </>}
          </div>
        </section>
        <section className="service-faq-section" aria-labelledby="service-faq-title">
          <div className="inner">
            <div className="reveal"><p className="s-tag">Before You Enquire</p><h2 className="s-title" id="service-faq-title">Scope questions, <em>answered clearly.</em></h2></div>
            <div className="service-faq-list">
              {visibleFaqs.map((item) => <details className="reveal" key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
