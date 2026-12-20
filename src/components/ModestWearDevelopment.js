import Link from "next/link";
import { MODEST_WEAR_FAQS } from "@/data/serviceFaqs";
import styles from "./ModestWearDevelopment.module.css";

export { MODEST_WEAR_FAQS };

const categories = [
  ["01", "Abayas", "Open and closed abayas, everyday styles, occasion pieces and embellished designs with controlled length, drape and coverage."],
  ["02", "Kaftans & modest dresses", "Fluid, structured, layered or occasion silhouettes developed around movement, opacity, construction and finish."],
  ["03", "Scarves & layering pieces", "Coordinated scarves, capes, kimono layers and modest separates reviewed as products or within a collection."],
  ["04", "Private-label collections", "Original or adapted modest-wear capsules with labels, trims, packaging and colourways scoped for the intended market."],
];

const deliverables = [
  "Design direction, technical flats or tech packs where scoped",
  "Fabric, trim, colour and embellishment review",
  "Supplier-ready development information",
  "Prototype or pre-production sample route",
  "Consolidated fit, construction and finish comments",
  "Approved product references and production checkpoints",
  "Project-specific MOQ, quotation and schedule",
  "Packing, dispatch and destination assumptions where relevant",
];

const process = [
  ["01", "Brief & feasibility", "We review styles, quantities, target market, price position, references and required services. Missing decisions and capability constraints are identified before scope."],
  ["02", "Development plan", "The proposal defines deliverables, materials route, sample stages, revision limits, dependencies, quotation basis and a project-specific timeline before payment."],
  ["03", "Sample & approve", "The product is developed against the agreed documents. Fit, coverage, drape, construction and finish feedback is consolidated before written approval."],
  ["04", "Production control", "When manufacturing is included, MOQ and bulk terms are confirmed for the approved product, followed by agreed quality, packing and dispatch checkpoints."],
];

const specialistRoutes = [
  ["Abaya development", "Review an abaya-specific route from technical files and sampling through an approved production scope.", "/solutions/abaya-manufacturer-pakistan"],
  ["Private-label modest wear", "Define the product, branding, packaging and supplier responsibilities for a private-label collection.", "/solutions/private-label-modest-clothing-manufacturer"],
  ["Small-batch feasibility", "Assess a proposed quantity against the garment, materials, colours, trims, packaging and supplier route.", "/solutions/low-moq-clothing-manufacturer-pakistan"],
  ["Garment sampling", "Choose the physical sample stage and approval record needed before a later production decision.", "/solutions/fashion-sampling-services"],
];

const responsibilities = [
  ["Zameett scope", "Design refinement, technical-development review and supplier coordination are delivered only where they are named in the written proposal."],
  ["Reviewed supplier scope", "Fabric, sampling, embellishment, garment production, packing or dispatch may be performed by reviewed third-party suppliers when included in the agreed route."],
  ["Your approvals", "You approve the agreed files, materials, physical sample, substitutions, quantities, payment stages and shipping or import assumptions before the next stage begins."],
];

export default function ModestWearDevelopment() {
  return (
    <section className={styles.section} id="modest-wear-development" aria-labelledby="modest-wear-development-title">
      <div className="inner">
        <div className={`${styles.heading} reveal`}>
          <div><p className={styles.eyebrow}>From concept to approved product</p><h2 id="modest-wear-development-title">A controlled route for developing modest wear.</h2></div>
          <p>Use one stage or build a connected route from design through sampling and production. Each project is scoped around what is ready, what still needs development and which approvals protect the final garment.</p>
        </div>

        <div className={styles.categoryGrid}>
          {categories.map(([number, title, description], index) => <article className={`${styles.categoryCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>

        <div className={`${styles.scopePanel} reveal`}>
          <div><p className={styles.eyebrow}>Possible project deliverables</p><h2>Defined around the product—not a generic package.</h2><p>Only the deliverables named in your written proposal are included. Physical sampling, manufacturing, material purchasing, freight and duties are separate unless explicitly quoted.</p></div>
          <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>

        <div className={styles.process} id="development-process">
          <div className={`${styles.processHeading} reveal`}><p className={styles.eyebrow}>Four-step process</p><h2>Decide, develop, approve, then produce.</h2></div>
          <div className={styles.processGrid}>{process.map(([number, title, description], index) => <article className={`${styles.processCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>

        <div className={styles.routes} id="specialist-modest-wear-routes">
          <div className={`${styles.routesHeading} reveal`}>
            <div><p className={styles.eyebrow}>Choose the right starting point</p><h2>Specialist routes for the stage you are in.</h2></div>
            <p>Use the closest route to understand the decisions and information needed. Capability, scope, MOQ, quotation and timing are still confirmed for the actual project before payment.</p>
          </div>
          <div className={styles.routesGrid}>
            {specialistRoutes.map(([title, description, href], index) => (
              <Link className={`${styles.routeCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} href={href} key={href}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <strong>Review this route <i aria-hidden="true">&rarr;</i></strong>
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.responsibility} id="production-responsibilities">
          <div className={`${styles.responsibilityHeading} reveal`}>
            <div><p className={styles.eyebrow}>Transparent responsibility map</p><h2>Know who is responsible before work begins.</h2></div>
            <p>The proposal identifies which services Zameett delivers directly and which activities are performed by reviewed third-party suppliers. No factory ownership or universal in-house capability is implied.</p>
          </div>
          <div className={styles.responsibilityGrid}>
            {responsibilities.map(([title, description], index) => <article className={`${styles.responsibilityCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
          <div className={`${styles.responsibilityActions} reveal`}><Link href="/supply-chain">Review supply chain & quality</Link><Link href="/how-it-works#workflow">See approval stages</Link></div>
        </div>

        <section className={`${styles.quote} reveal`} id="manufacturing-quote-brief" aria-labelledby="manufacturing-quote-title" tabIndex={-1}>
          <div>
            <span>Project-specific quotation</span>
            <h2 id="manufacturing-quote-title">What to include in a manufacturing enquiry</h2>
          </div>
          <div>
            <ul className={styles.quoteList}>
              <li><strong>Product and stage.</strong> Send a sketch, reference or tech pack. Tell us where you are in development and list any fabric, trim or embellishment choices.</li>
              <li><strong>Order details.</strong> Share estimated quantities per style and the size and colour split if known. Include any labelling and packaging requirements.</li>
              <li><strong>Timing and destination.</strong> Include your target date and delivery country. For UK orders, add the city or region so we can review freight and import assumptions.</li>
            </ul>
            <p>Share the details you have. We confirm scope, timing and any production MOQ before payment.</p>
            <div>
              <Link className={styles.quotePrimary} href="/contact?service=clothing-manufacturing#get-in-touch">Request a project review <span aria-hidden="true">&rarr;</span></Link>
              <Link href="/services/fashion-tech-packs">Explore technical development</Link>
              <Link href="/solutions/fashion-sampling-services">Explore sampling support</Link>
              <Link href="/pricing">Review design pricing</Link>
              <Link href="/portfolio">View selected work</Link>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
