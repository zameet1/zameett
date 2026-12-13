import Link from "next/link";
import CoverImage from "@/components/CoverImage";
import AbayaFactsBox from "@/components/AbayaFactsBox";
import ABAYA_FACTS from "@/data/abayaFacts";
import styles from "./AbayaTechPackAuthority.module.css";

const pageControls = [
  ["Technical flats", "Front, back and any required side, inside or detail views", "Shows the approved silhouette and visible construction without fashion-illustration distortion"],
  ["Construction details", "Openings, seams, hems, sleeves, cuffs, lining and finishing call-outs", "Identifies how the garment should be assembled and where a detail needs clarification"],
  ["Measurement specification", "Named points of measure, method, units, sample size, values and approved tolerances", "Creates one reference for sample checking and supplier questions"],
  ["Bill of materials", "Main fabric, lining, trims, closures, thread and component status", "Connects each part of the garment to the intended material and colour"],
  ["Colourways", "Approved fabric, trim, artwork and component combinations", "Prevents colour decisions from being inferred from an inspiration image"],
  ["Embellishment placement", "Artwork version, physical scale, technique, orientation and placement dimensions", "Gives the specialist a controlled basis for a panel or garment sample"],
  ["Labels and packaging", "Required brand, care, size and packing information when included", "Separates product documentation from destination-specific brand responsibilities"],
];

const comparisonRows = [
  ["Consultation", "Project brief reviewed; written scope confirmed before payment", "Varies by listing and seller; confirm before purchase", "The user defines and verifies every input"],
  ["Revisions", "Selected package or proposal states the included rounds", "Varies by listing and order terms", "Self-managed"],
  ["Source files", "Included only where the selected package or proposal states them", "Varies by listing and file terms", "Limited to the chosen template format"],
  ["Sampling follow-up", "Separate from the tech pack; can be scoped for a reviewed project", "Not assumed; confirm with the seller", "No technical follow-up service"],
  ["Accountability", "Named deliverables, assumptions, exclusions and current revision record", "Listing, platform and seller terms apply", "The user owns completeness and version control"],
];

const decisions = [
  ["01", "Length and proportion", "Garment length, hem shape, ease and overall proportion are documented around the intended silhouette and size scope."],
  ["02", "Openings and closures", "Open or closed fronts, plackets, snaps, zips, ties and overlap are clarified instead of left to supplier interpretation."],
  ["03", "Sleeves and movement", "Sleeve shape, cuff construction, reach and layering requirements are called out where they affect fit and coverage."],
  ["04", "Fabric and drape", "Main fabric, lining and interfacing decisions are recorded with the weight, opacity and drape direction required for development."],
  ["05", "Embellishment placement", "Embroidery, beadwork, crystals, trims and prints are positioned with scale, artwork and application notes where scoped."],
  ["06", "Measurement control", "Points of measurement and technical sizing information create a traceable reference for sampling and supplier questions."],
];

const guides = [
  ["Build the right document", "How to Create a Tech Pack for Abayas", "/blog/how-to-create-a-tech-pack-for-abayas"],
  ["Understand the complete structure", "What Is a Fashion Tech Pack?", "/blog/what-is-a-tech-pack"],
  ["Review a production-ready layout", "Tech Pack Example Guide", "/blog/tech-pack-example"],
  ["Control every material", "Bill of Materials in Fashion", "/blog/bill-of-materials-fashion"],
];

const briefItems = [
  ["01", "Garment direction", "Share the clearest sketch, reference or existing garment available, plus the abaya type, opening, sleeve, length, layering and intended customer."],
  ["02", "Technical decisions", "Add any known size scope, fabric and lining direction, colourways, trims, closures, print, embroidery, beadwork or other placement requirements."],
  ["03", "Handover needs", "Tell us the required file format, supplier questions, target timing and whether the pack is for quotation, sampling or an existing development route."],
];

export default function AbayaTechPackAuthority() {
  const publishableAssets = Array.isArray(ABAYA_FACTS.publishableAssets)
    ? ABAYA_FACTS.publishableAssets.filter(Boolean)
    : [];
  const adjacentGarments = Array.isArray(ABAYA_FACTS.garmentTypes)
    ? ABAYA_FACTS.garmentTypes.filter((item) => item && !String(item).toLowerCase().includes("abaya"))
    : [];

  return (
    <section className={styles.section} id="abaya-tech-pack-specialist" aria-labelledby="abaya-tech-pack-specialist-title">
      <div className="inner">
        <div className={`${styles.heading} reveal`}>
          <div>
            <p className={styles.eyebrow}>Specialist abaya technical development</p>
            <h2 id="abaya-tech-pack-specialist-title">The details your manufacturer should not have to guess.</h2>
          </div>
          <p>
            An abaya tech pack needs more than a front and back drawing. It should communicate the decisions that
            control coverage, movement, drape, opening construction and decorative placement for the approved style.
          </p>
        </div>

        <div className={styles.decisionGrid}>
          {decisions.map(([number, title, description], index) => (
            <article className={`${styles.decisionCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className={styles.pageGuide} aria-labelledby="abaya-tech-pack-pages-title">
          <div className={`${styles.pageGuideHeading} reveal`}>
            <p className={styles.eyebrow}>What is on each page</p>
            <h2 id="abaya-tech-pack-pages-title">What an abaya tech pack includes and why a supplier needs it.</h2>
            <p>Every pack is scoped around the actual garment. The table shows the purpose of the core document groups; it does not promise that every project needs the same number of pages.</p>
          </div>
          <div className={`${styles.tableScroll} reveal`} tabIndex="0" role="region" aria-label="Abaya tech pack page guide">
            <table>
              <thead><tr><th scope="col">Page or section</th><th scope="col">What it controls</th><th scope="col">Why the supplier needs it</th></tr></thead>
              <tbody>{pageControls.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>

        <AbayaFactsBox include={["techPack", "garmentTypes"]} />

        {adjacentGarments.length > 0 && <p className={`${styles.adjacent} reveal`}>
          Owner-confirmed adjacent garment types currently accepted for review: <strong>{adjacentGarments.join(", ")}</strong>. Each receives its own construction and measurement scope.
        </p>}

        <div className={styles.realPack} aria-labelledby="real-abaya-tech-pack-title">
          <div className={`${styles.pageGuideHeading} reveal`}>
            <p className={styles.eyebrow}>See the evidence boundary</p>
            <h2 id="real-abaya-tech-pack-title">{publishableAssets.length ? "See permission-cleared abaya tech-pack pages." : "Illustrative references now; real project pages need permission."}</h2>
            <p>{publishableAssets.length ? "These files are listed by the owner as permission-cleared publication assets." : "The existing gallery explains the documentation route, but it is not labelled as a client case study. A real annotated flat, spec page, BOM and embellishment page will appear here only after the owner supplies permission-cleared files."}</p>
          </div>
          {publishableAssets.length > 0 && <div className={styles.assetGrid}>
            {publishableAssets.slice(0, 5).map((asset, index) => <figure className="reveal" key={asset}>
              <div><CoverImage src={asset} alt={`Permission-cleared abaya technical document ${index + 1}`} sizes="(max-width: 760px) 100vw, 33vw" /></div>
              <figcaption>Permission-cleared Zameett abaya technical-document reference {index + 1}.</figcaption>
            </figure>)}
          </div>}
          {/* TODO(owner): supply an annotated flat, measurement page, BOM page and embellishment-placement page with publication permission. */}
        </div>

        <div className={styles.comparison} aria-labelledby="abaya-tech-pack-comparison-title">
          <div className={`${styles.pageGuideHeading} reveal`}>
            <p className={styles.eyebrow}>Choose the right route</p>
            <h2 id="abaya-tech-pack-comparison-title">Studio service, marketplace gig or DIY template?</h2>
            <p>None is automatically right for every brand. Compare the written inclusions and responsibility route before choosing.</p>
          </div>
          <div className={`${styles.tableScroll} reveal`} tabIndex="0" role="region" aria-label="Abaya tech pack development routes compared">
            <table>
              <thead><tr><th scope="col">Decision</th><th scope="col">Zameett studio service</th><th scope="col">Marketplace gig</th><th scope="col">DIY template</th></tr></thead>
              <tbody>{comparisonRows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>

        <div className={`${styles.handoff} reveal`}>
          <div>
            <span>Clear output</span>
            <h2>One controlled reference for quotation, sampling and revision.</h2>
          </div>
          <div className={styles.handoffCopy}>
            <p>
              The final scope confirms the included pages, source files, measurement information, colourways,
              revision rounds and delivery estimate before payment.
            </p>
            <div>
              <Link href="/pricing#package-design-techpack-starter">Compare published packages</Link>
              <Link href="/resources/abaya-measurement-spec-template">Download the free measurement template</Link>
              <Link href="/contact?service=abaya-tech-pack-designer&source_page=%2Fsolutions%2Fabaya-tech-pack-designer#get-in-touch">Send your abaya brief <span aria-hidden="true">&rarr;</span></Link>
            </div>
          </div>
        </div>

        <div className={styles.brief} aria-labelledby="abaya-tech-pack-brief-title">
          <div className={`${styles.briefHeading} reveal`}>
            <div>
              <p className={styles.eyebrow}>What to send for a scope review</p>
              <h2 id="abaya-tech-pack-brief-title">A clearer brief creates a more accurate proposal.</h2>
            </div>
            <p>Unknown details can stay open for review. We identify the decisions that need clarification instead of treating references as an approved specification.</p>
          </div>
          <div className={styles.briefGrid}>
            {briefItems.map(([number, title, description], index) => (
              <article className={`${styles.briefCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className={`${styles.nextRoutes} reveal`} aria-label="Related next steps">
            <Link href="/portfolio#portfolio-gallery">View relevant portfolio work</Link>
            <Link href="/solutions/abaya-manufacturer-pakistan">Review abaya manufacturing support</Link>
            <Link href="/solutions/fashion-sampling-services">Plan a garment sample</Link>
            <Link href="/resources/abaya-measurement-spec-template">Use the free abaya measurement template</Link>
          </div>
        </div>

        <div className={styles.guides} aria-labelledby="abaya-tech-pack-guides-title">
          <div className={`${styles.guidesHeading} reveal`}>
            <p className={styles.eyebrow}>Research before you brief</p>
            <h2 id="abaya-tech-pack-guides-title">Useful technical guides.</h2>
          </div>
          <div className={styles.guideGrid}>
            {guides.map(([label, title, href], index) => (
              <Link className={`${styles.guideCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} href={href} key={href}>
                <span>{label}</span>
                <h3>{title}</h3>
                <b>Read guide <i aria-hidden="true">&rarr;</i></b>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
