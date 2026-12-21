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

function CuffExample({ quoteHref }) {
  return (
    <div className={`${styles.example} reveal`} id="abaya-cuff-example">
      <figure>
        <svg viewBox="0 0 340 266" role="img" aria-labelledby="cuff-diagram-title">
          <title id="cuff-diagram-title">Sleeve laid flat. A06 spans the finished opening. The placement gap runs from the bottom of the embroidery to the finished edge.</title>
          <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M70 25 53 183H243L226 25 187 35 148 25 109 35Z" fill="var(--ivory)" />
            <path d="M55 172H241 M148 42V157" fill="none" strokeDasharray="4 4" strokeWidth="1" />
          </g>
          <g stroke="var(--gold-deep)" fill="var(--gold-pale)" strokeWidth="1.6">
            {[88, 118, 148, 178, 208].map((x) => (
              <g key={x} transform={`translate(${x} 131)`}>
                <path d="M0 0Q-17-12 0-27Q17-12 0 0Z M0 0Q-15 0-15-12Q0-12 0 0Z M0 0Q15 0 15-12Q0-12 0 0Z" />
                <path d="M0-17V0" />
              </g>
            ))}
          </g>
          <g stroke="currentColor" fill="none">
            <path d="M53 191V214M243 191V214M53 206H243 M249 183H286M229 131H286M278 131V183" />
            <path strokeWidth="2" d="M49 210l8-8M239 210l8-8M274 135l8-8M274 187l8-8" />
          </g>
          <g fill="currentColor" fontSize="15" fontWeight="600">
            <text x="148" y="239" textAnchor="middle">A06 · Cuff opening</text>
            <text x="288" y="162">Gap</text>
          </g>
        </svg>
        <figcaption>Illustrative detail · Flat sleeve, front view</figcaption>
      </figure>
      <div>
        <p className={styles.eyebrow}>Worked example</p>
        <h2>Where should the embroidery sit?</h2>
        <dl>
          <dt>Design brief</dt>
          <dd>Keep a row of embroidery above the cuff so the hem stitching stays clear of the motif.</dd>
          <dt>Tech pack instruction</dt>
          <dd>Centre the motif row on the front of each sleeve. Record the flat opening width in A06. On the artwork page, mark the gap from the finished edge to the lowest stitch of the motif.</dd>
          <dt>Sample check</dt>
          <dd>Lay both sleeves flat. Compare the openings, then measure the gap on each sleeve. If one row sits higher, mark the correction on a photo before the next sample.</dd>
        </dl>
        <Link href={quoteHref}>Discuss your abaya design <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  );
}

export default function AbayaTechPackAuthority({ quoteHref }) {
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

        <CuffExample quoteHref={quoteHref} />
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
            <p>Use this table to decide which pages your supplier needs. We confirm the pages, file formats and revisions for your style before payment.</p>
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
          We also review <strong>{adjacentGarments.join(", ")}</strong>. Each style needs its own construction and measurement details.
        </p>}

        {publishableAssets.length > 0 && <div className={styles.realPack} aria-labelledby="real-abaya-tech-pack-title">
          <div className={`${styles.pageGuideHeading} reveal`}>
            <p className={styles.eyebrow}>Shared with permission</p>
            <h2 id="real-abaya-tech-pack-title">Inside an abaya tech pack</h2>
            <p>Compare the detail views with the notes that guide the sample maker.</p>
          </div>
          <div className={styles.assetGrid}>
            {publishableAssets.slice(0, 5).map((asset, index) => <figure className="reveal" key={asset}>
              <div><CoverImage src={asset} alt={`Abaya technical document ${index + 1}`} sizes="(max-width: 760px) 100vw, 33vw" /></div>
              <figcaption>Abaya tech pack detail {index + 1}</figcaption>
            </figure>)}
          </div>
          {/* TODO(owner): supply an annotated flat, measurement page, BOM page and embellishment-placement page with publication permission. */}
        </div>}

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
              <Link href={quoteHref}>Send your abaya brief <span aria-hidden="true">&rarr;</span></Link>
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
