import Link from "next/link";
import { notFound } from "next/navigation";
import CoverImage from "@/components/CoverImage";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import ServicePricingHighlight from "@/components/ServicePricingHighlight";
import AbayaTechPackAuthority from "@/components/AbayaTechPackAuthority";
import AbayaManufacturingAuthority from "@/components/AbayaManufacturingAuthority";
import manufacturingStyles from "@/components/AbayaManufacturingAuthority.module.css";
import AbayaFactsBox from "@/components/AbayaFactsBox";
import AbayaClusterLinks from "@/components/AbayaClusterLinks";
import SamplingStageGuide from "@/components/SamplingStageGuide";
import { getPackagesByCategory } from "@/data/pricing";
import ABAYA_FACTS from "@/data/abayaFacts";
import { briefHref } from "@/lib/briefLinks";
import { ORGANIZATION_ID, createPageMetadata } from "@/lib/seo";
import { SOLUTIONS, getSolution } from "../solutions";

export const dynamicParams = false;

const siteUrl = "https://zameett.com";

export function generateStaticParams() {
  return SOLUTIONS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};

  return createPageMetadata({
    title: solution.seoTitle || solution.keyword,
    description: solution.seoDescription || solution.description,
    path: `/solutions/${solution.slug}`,
    image: {
      url: solution.cover,
      width: 1600,
      height: 1132,
      alt: solution.title,
    },
  });
}

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const solutionPricingCategory = ["fashion-tech-pack-design-service", "abaya-tech-pack-designer"].includes(solution.slug)
    ? "design-techpack"
    : solution.slug === "custom-textile-pattern-designer"
      ? "custom-print"
      : null;
  const solutionPackages = solutionPricingCategory ? getPackagesByCategory(solutionPricingCategory) : [];
  const solutionStartingPrice = solutionPackages.length ? Math.min(...solutionPackages.map((item) => item.price)) : null;

  const pageUrl = `${siteUrl}/solutions/${solution.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": pageUrl + "#service",
    name: solution.keyword,
    description: solution.description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    image: `${siteUrl}${solution.cover}`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
    availableChannel: { "@type": "ServiceChannel", serviceUrl: `${siteUrl}/contact` },
    serviceType: solution.keyword,
    ...(solutionPackages.length ? {
      offers: solutionPackages.map((item) => ({
        "@type": "Offer",
        price: item.price,
        priceCurrency: "USD",
        url: `${siteUrl}/pricing#package-${item.slug}`,
        itemOffered: {
          "@type": "Service",
          name: item.name,
          description: item.subtitle,
        },
      })),
    } : {}),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: solution.faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
      { "@type": "ListItem", position: 3, name: solution.keyword, item: pageUrl },
    ],
  };

  const solutionPath = `/solutions/${solution.slug}`;
  const quoteHref = briefHref(solutionPath);
  const titleLead = solution.title.slice(0, -solution.titleAccent.length);
  const isAbayaTechPack = solution.slug === "abaya-tech-pack-designer";
  const isAbayaManufacturer = solution.slug === "abaya-manufacturer-pakistan";
  const techPackTurnaround = ABAYA_FACTS.techPack?.turnaroundDays;
  const heroAnswer = isAbayaTechPack
    ? `Send a sketch or reference photo. We turn your abaya design into technical drawings, measurements and construction notes your supplier can use to quote or sample the style. Packages${solutionStartingPrice !== null ? ` start at $${solutionStartingPrice} USD` : " are available"}. We confirm the pages, files, revisions and price before payment.`
    : `${solution.description} ${solutionStartingPrice !== null
      ? `Published packages start at $${solutionStartingPrice} USD, with deliverables, revisions and the package-specific schedule confirmed before payment.`
      : "Deliverables, timing, price and any physical-production MOQ are confirmed for the reviewed project before payment."}`;
  const policyLinks = solution.slug === "fashion-sampling-services"
    ? [
        ["Sample scope, feedback and approval terms", "/sampling-policy"],
        ["Revision and scope-change terms", "/revision-policy"],
        ["Shipping and delivery responsibilities", "/shipping-delivery"],
      ]
    : solution.slug === "editable-fashion-tech-pack-template"
      ? [
          ["Digital product licence", "/digital-product-licence"],
          ["Digital product refund terms", "/digital-product-refund"],
          ["Intellectual-property and permitted-use terms", "/intellectual-property"],
        ]
      : solution.slug.includes("manufacturer") || solution.slug === "fashion-production-management"
        ? [
            ["Project-specific manufacturing terms", "/manufacturing-terms"],
            ["Sample approval terms", "/sampling-policy"],
            ["Shipping and delivery responsibilities", "/shipping-delivery"],
          ]
        : solution.slug === "abaya-tech-pack-designer"
          ? [
              ["Revision and scope-change terms", "/revision-policy"],
              ["Intellectual-property and file-ownership terms", "/intellectual-property"],
              ["Refund and cancellation terms", "/refund-cancellation"],
            ]
          : [];

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <main className={`intent-page${solution.slug === "fashion-sampling-services" ? " intent-page-sampling" : ""}`}>
        <header className="intent-hero">
          <div className="inner intent-hero-grid">
            <div className="intent-hero-copy">
              <p className="crumb"><Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/services">Services</Link> &nbsp;/&nbsp; {solution.keyword}</p>
              <p className="s-tag">{solution.eyebrow}</p>
              <h1>{titleLead}<em>{solution.titleAccent}</em></h1>
              <p className="intent-lead" id="service-answer">
                {heroAnswer}
                {isAbayaManufacturer && (
                  <>{" "}<a className={manufacturingStyles.deliveryLink} href="#uk-abaya-delivery">See what to share for UK delivery</a>.</>
                )}
              </p>
              <div className="intent-actions">
                <Link href={quoteHref} className="btn btn-gold">Request a Project Review &rarr;</Link>
                <a href={isAbayaTechPack ? "#abaya-cuff-example" : "#solution-overview"} className="btn btn-outline-ivory">
                  {isAbayaTechPack ? "See a cuff example" : "Explore the Service"}
                </a>
              </div>
              <div className="intent-trust" aria-label="Service commitments">
                {(solution.trustPoints || ["Project-specific scope", "Documented approvals", "Worldwide enquiries"]).map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            <div className="intent-hero-image">
              <CoverImage
                src={solution.cover}
                alt={`${solution.keyword} by Zameett`}
                priority
                sizes="(max-width: 960px) 100vw, 38vw"
              />
            </div>
          </div>
        </header>
        <section className="intent-overview" id="solution-overview">
          <div className="inner intent-overview-grid">
            <div className="reveal">
              <p className="s-tag">Who This Service Is For</p>
              <h2 className="s-title">{isAbayaTechPack ? <>Is this abaya tech-pack service right for <em>your project?</em></> : isAbayaManufacturer ? <>Is this abaya manufacturing route right for <em>your brand?</em></> : <>Support matched to <em>your product and brief.</em></>}</h2>
              <p className="s-body">{solution.fit}</p>
            </div>
            <dl className="intent-facts" aria-label="Service key facts">
              <div className="reveal"><dt>Estimated timeline</dt><dd>{isAbayaTechPack ? (techPackTurnaround != null ? `Allow around ${techPackTurnaround} days. We confirm your schedule before payment.` : "We confirm timing before payment based on your design, available references, required pages and review rounds.") : solution.timeline}</dd></div>
              <div className="reveal"><dt>MOQ information</dt><dd>{solution.moq}</dd></div>
              <div className="reveal"><dt>Pricing approach</dt><dd>{solutionStartingPrice !== null ? `Published packages start at $${solutionStartingPrice} USD, with scope confirmed before payment.` : solution.pricing || "Custom work is priced from the approved scope, not a generic package that hides material or production variables."}<a className="intent-fact-link" href="#service-pricing">{solutionStartingPrice !== null ? "View related packages" : "Review the quote route"} →</a></dd></div>
            </dl>
          </div>
        </section>
        {isAbayaTechPack && <AbayaTechPackAuthority quoteHref={quoteHref} />}
        {isAbayaManufacturer && <div className="inner"><AbayaFactsBox include={["moq", "sampling", "bulkLeadTimeWeeks", "sizeRange", "fabrics", "shipping"]} /></div>}
        {isAbayaManufacturer && <AbayaManufacturingAuthority quoteHref={quoteHref} />}
        {solution.slug === "fashion-sampling-services" && <SamplingStageGuide />}

        <ServicePricingHighlight
          packages={solutionPackages}
          sectionId="service-pricing"
          eyebrow={solutionPackages.length ? "Related Published Packages" : "Transparent Quote Route"}
          title={solutionPackages.length ? `Packages related to ${solution.keyword}.` : `Pricing for ${solution.keyword}.`}
          description={solutionPackages.length ? "Compare defined creative scopes and starting prices before sending your brief." : solution.pricingSectionDescription || "This service is quoted from the reviewed product, quantity, materials, complexity, timeline and destination."}
          quoteHref={quoteHref}
          customTitle={`${solution.keyword} project quote`}
          customDescription={solution.quoteDescription || "We review the actual requirements, confirm capability and provide written scope, timing, assumptions and commercial terms before commitment."}
          customChecklist={solution.pricingChecklist}
          customQuoteNote={solution.pricingQuoteNote}
          customCtaLabel={solution.pricingCtaLabel}
          customFooterDescription={solution.pricingFooterDescription}
          footerHref={solution.pricingFooterHref}
          footerLabel={solution.pricingFooterLabel}
        />
        <section className="services intent-deliverables">
          <div className="inner">
            <div className="svc-head reveal">
              <div>
                <p className="s-tag">What You Receive</p>
                <h2 className="s-title">{isAbayaTechPack ? <>What an abaya tech pack <em>can include.</em></> : isAbayaManufacturer ? <>What an approved abaya project <em>can include.</em></> : <>What is included <em>in your project.</em></>}</h2>
              </div>
              <p className="s-body">We agree every deliverable before work begins, so you know what is included and what you will receive.</p>
            </div>
            <div className="svc-grid intent-receive-grid">
              {solution.deliverables.map((item, index) => (
                <article key={item} className="svc-card reveal">
                  <div className="svc-num" aria-hidden="true">0{index + 1}</div>
                  <h3>{item}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="intent-portfolio" id="portfolio">
          <div className="inner">
            <div className="intent-section-head reveal">
              <div><p className="s-tag">{solution.galleryEyebrow || "Relevant Portfolio"}</p><h2 className="s-title">{solution.galleryTitleLead || "Work made for "}<em>{solution.galleryTitleAccent || "real production."}</em></h2></div>
              <Link href={solution.galleryCtaHref || "/portfolio#portfolio-gallery"} className="btn btn-outline">{solution.galleryCtaLabel || "Explore Full Portfolio"} →</Link>
            </div>
            <div className="intent-gallery">
              {solution.gallery.map((image, index) => (
                <div className="intent-gallery-item reveal" key={image}>
                  <CoverImage src={image} alt={`${solution.galleryAlt || `${solution.keyword} portfolio example`} ${index + 1}`} sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="intent-process">
          <div className="inner">
            <div className="reveal">
              <p className="s-tag">The Process</p>
              <h2 className="s-title">{isAbayaTechPack ? <>How abaya tech-pack <em>development works.</em></> : isAbayaManufacturer ? <>How abaya development moves from <em>brief to approved handover.</em></> : <>Four steps. <em>One agreed process.</em></>}</h2>
            </div>
            <div className="intent-process-grid">
              {solution.process.map((step, index) => (
                <article key={step} className="reveal"><span>{index + 1}</span><p>{step}</p></article>
              ))}
            </div>
          </div>
        </section>

        {solution.resources?.length ? (
          <section className="service-learning-section" aria-labelledby="solution-learning-title">
            <div className="inner">
              <div className="svc-head reveal"><div><p className="s-tag">{solution.resourceEyebrow || "Prepare Before You Sample"}</p><h2 className="s-title" id="solution-learning-title">{solution.resourceTitleLead || "Useful guides for a "}<em>{solution.resourceTitleAccent || "clearer handoff."}</em></h2></div><p className="s-body">{solution.resourceDescription || "Review the files, sample stages and production decisions that help make physical development more controlled."}</p></div>
              <div className="service-learning-grid">{solution.resources.map(([label, href]) => <Link className="reveal" key={href} href={href}>{label}<span aria-hidden="true">&rarr;</span></Link>)}</div>
              {policyLinks.length > 0 && <>
                <div className="svc-head reveal"><div><p className="s-tag">Project Terms</p><h2 className="s-title">Policies relevant to <em>this service route.</em></h2></div><p className="s-body">Review the general policy, then rely on the written project scope for the terms that apply to your product.</p></div>
                <div className="service-learning-grid">{policyLinks.map(([label, href]) => <Link className="reveal" key={href} href={href}>{label}<span aria-hidden="true">&rarr;</span></Link>)}</div>
              </>}
            </div>
          </section>
        ) : null}

        <section className="intent-faq">
          <div className="inner intent-faq-grid">
            <div className="reveal"><p className="s-tag">Frequently Asked Questions</p><h2 className="s-title">Useful answers before you <em>request a quote.</em></h2></div>
            <div className="reveal"><FaqAccordion items={solution.faqs} /></div>
          </div>
        </section>

        {(isAbayaTechPack || isAbayaManufacturer) && <AbayaClusterLinks currentPath={solutionPath} />}

        <section className="cta reveal">
          <p className="s-tag">{solution.ctaEyebrow || "Tell Us What You Are Building"}</p>
          <h2 className="s-title">{solution.ctaTitleLead || "Get a project-specific scope, timeline and "}<em>{solution.ctaTitleAccent || "MOQ."}</em></h2>
          <p className="cta-sub">{solution.ctaDescription || "Share your designs, quantity and destination. We will review the details and tell you what we recommend next."}</p>
          <div className="cta-btns"><Link href={quoteHref} className="btn btn-gold">{solution.ctaPrimaryLabel || "Get a Quote"} →</Link><Link href={solution.ctaSecondaryHref || "/services#service-routes"} className="btn btn-outline-ivory">{solution.ctaSecondaryLabel || "View All Services"}</Link></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
