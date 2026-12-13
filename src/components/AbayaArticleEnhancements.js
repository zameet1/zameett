import Link from "next/link";
import CoverImage from "@/components/CoverImage";
import ABAYA_FACTS from "@/data/abayaFacts";
import AbayaFactsBox from "@/components/AbayaFactsBox";
import styles from "./AbayaArticleEnhancements.module.css";

const MEASUREMENT_POINTS = [
  ["Full length from high point shoulder", "Place the garment flat and measure from the high point shoulder beside the neckline to the intended lowest hem point.", "A vertical line from high point shoulder to hem on the front or back flat."],
  ["Shoulder width", "Measure between the defined shoulder or sleeve-join points with the garment lying naturally and without stretching.", "A horizontal line across the back shoulder line, with both endpoints labelled."],
  ["Chest / bust", "Measure straight across the designated chest line on the closed, flat garment; state whether the specification records a half or full circumference.", "A horizontal line between the side seams or approved garment edges at the named chest line."],
  ["Sleeve length", "Measure from the construction point named in the pack to the finished sleeve edge. The start point must change when the sleeve construction changes.", "A line following the upper sleeve from shoulder, neck or centre-back reference to the cuff."],
  ["Bicep", "Measure across the sleeve at the designated upper-arm line, perpendicular to the sleeve direction, without stretching the fabric.", "A short cross-sleeve line at the named bicep position."],
  ["Cuff opening", "Measure the finished sleeve opening edge to edge while it lies flat; identify any placket, elastic or adjustable closure separately.", "A line across the finished cuff edge."],
  ["Neck width", "Measure between the two approved neck-and-shoulder reference points while keeping the garment square.", "A horizontal line across the neckline at the shoulder reference."],
  ["Front neck drop", "Measure vertically from the high-point-shoulder level to the lowest centre-front neckline point.", "A vertical line at centre front from the shoulder reference level to the neckline."],
  ["Back neck drop", "Measure vertically from the high-point-shoulder level to the lowest centre-back neckline point.", "A vertical line at centre back from the shoulder reference level to the neckline."],
  ["Hem sweep", "Measure along the flat finished hem and state clearly whether the value represents the half sweep or the complete opening.", "A horizontal or shaped dimension line following the lowest hem edge."],
  ["Front opening length", "Measure from the approved neckline start to the finished end of the front opening, placket or closure route.", "A centre-front dimension line with the opening start and end marked."],
  ["Slit height", "Measure from the finished hem to the top of the slit along the relevant seam or opening edge.", "A vertical line beside the side, front or back slit."],
  ["Hood dimensions, when used", "Record the finished hood height, width and opening route from the exact construction points identified on the detail flat.", "Separate hood detail view with each start and end point labelled."],
];

const COST_DRIVERS = [
  ["Product definition", "Silhouette, construction, lining, openings and size scope", "Current approved brief or specification"],
  ["Materials", "Fabric quality, usable width, colour, consumption, trims and lining", "Named reference, purchase basis and approval status"],
  ["Surface detail", "Embroidery, beadwork, print, appliqué or other specialist work", "Artwork, placement, sample and supplier assumptions"],
  ["Order structure", "Styles, colours, sizes, quantity and supplier minimums", "One style-colour-size matrix for every quote"],
  ["Brand and delivery", "Labels, packaging, inspection, freight and destination", "Included, excluded and buyer-supplied items"],
];

const MOQ_ILLUSTRATION = [
  ["Colour A", "5", "5", "5", "5", "20"],
  ["Colour B", "5", "5", "5", "5", "20"],
  ["Illustration total", "10", "10", "10", "10", "40"],
];

const TECH_PACK_MISTAKES = [
  "Using a fashion illustration without controlled front, back and required detail flats.",
  "Listing measurements without naming the start point, end point, garment position or half/full basis.",
  "Leaving openings, lining, sleeve construction or hem finish to supplier interpretation.",
  "Showing embellishment as inspiration without physical scale, placement references or an artwork version.",
  "Sending several conflicting files without one current revision and approval record.",
];

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function safeExamples() {
  return (ABAYA_FACTS.unitCostExamples || []).filter((item) =>
    item &&
    item.description &&
    Number.isFinite(item.quantity) &&
    Number.isFinite(item.exFactoryUsdFrom) &&
    Number.isFinite(item.exFactoryUsdTo),
  );
}

function AnswerPanel({ title, children }) {
  return (
    <aside className={styles.answer} aria-label={title}>
      <span>Direct answer</span>
      <h2>{title}</h2>
      <p>{children}</p>
    </aside>
  );
}

function ResponsiveTable({ ariaLabel, children }) {
  return (
    <div className={styles.tableScroll} tabIndex="0" role="region" aria-label={ariaLabel}>
      <table>{children}</table>
    </div>
  );
}

function CostAnswer() {
  const examples = safeExamples();
  if (!examples.length) {
    return (
      <AnswerPanel title="How much does abaya manufacturing cost?">
        Zameett does not publish one universal abaya unit price. The garment, fabric, construction, embellishment, quantity, branding, packaging and delivery basis must be reviewed together, then the exact scope and quotation are confirmed before payment.
      </AnswerPanel>
    );
  }

  const minimum = Math.min(...examples.map((item) => item.exFactoryUsdFrom));
  const maximum = Math.max(...examples.map((item) => item.exFactoryUsdTo));
  return (
    <AnswerPanel title="How much does abaya manufacturing cost?">
      The owner-confirmed Zameett guide examples below range from {money(minimum)} to {money(maximum)} ex-factory, but they are not a universal rate. Each row has a different garment, material, embellishment and quantity assumption, so a current project still needs its own written quotation.
    </AnswerPanel>
  );
}

function MoqAnswer() {
  const { perStyle, perColour } = ABAYA_FACTS.moq || {};
  if (perStyle == null && perColour == null) {
    return (
      <AnswerPanel title="What is the minimum order for an abaya?">
        Zameett does not advertise one unverified minimum. The applicable MOQ is confirmed for the garment, fabric, colour, embellishment, trims, packaging, size mix and suppliers after the actual brief is reviewed.
      </AnswerPanel>
    );
  }

  const parts = [
    perStyle != null ? `${perStyle} pieces per style` : null,
    perColour != null ? `${perColour} pieces per colour` : null,
  ].filter(Boolean);
  return (
    <AnswerPanel title="What is the minimum order for an abaya?">
      The owner-confirmed guide minimum is {parts.join(" and ")}. This remains subject to the exact fabric, colour, embellishment, trims, packaging, size mix and supplier route stated in the quotation.
    </AnswerPanel>
  );
}

function MeasurementDetail() {
  const publishableAssets = Array.isArray(ABAYA_FACTS.publishableAssets)
    ? ABAYA_FACTS.publishableAssets.filter(Boolean).slice(0, 5)
    : [];

  return (
    <section className={styles.section} aria-labelledby="abaya-pom-title">
      <p className="s-tag">Abaya points of measure</p>
      <h2 id="abaya-pom-title">Name every measurement and show exactly where it is taken.</h2>
      <p>These are general measurement methods, not a universal size chart. A real pack must state its own sample size, units, values, tolerances and construction-specific start and end points.</p>
      <ResponsiveTable ariaLabel="Abaya points of measure and methods">
        <thead><tr><th scope="col">Point of measure</th><th scope="col">How to measure</th><th scope="col">Where it sits on the flat</th></tr></thead>
        <tbody>{MEASUREMENT_POINTS.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </ResponsiveTable>
      <div className={styles.downloadPanel}>
        <div><span>Free editable resource</span><h3>Start with the Abaya Measurement Spec Template.</h3><p>Download the blank XLSX or print PDF, then adapt the rows to the actual construction and approved measurement method.</p></div>
        <Link className="btn btn-gold" href="/resources/abaya-measurement-spec-template">Open the free template &rarr;</Link>
      </div>
      <div className={styles.assetEvidence}>
        <h3>{publishableAssets.length ? "Permission-cleared abaya technical references" : "Real project pages are waiting for publication permission"}</h3>
        {publishableAssets.length ? (
          <div className={styles.assetGrid}>
            {publishableAssets.map((asset, index) => (
              <figure key={asset}>
                <div><CoverImage src={asset} alt={`Permission-cleared abaya technical-document reference ${index + 1}`} sizes="(max-width: 760px) 100vw, 33vw" /></div>
                <figcaption>Owner-confirmed abaya technical-document reference {index + 1}; private project information is not expanded.</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p>The guide uses a schematic measurement method and general practice. A real annotated flat, measurement-spec page, bill-of-materials page and embellishment-placement page will be added only after the owner supplies files cleared for publication.</p>
        )}
        {/* TODO(owner): supply a permission-cleared annotated abaya flat, measurement-spec page, BOM page and embellishment-placement page. */}
      </div>
      <div className={styles.mistakes}>
        <h3>Common abaya tech-pack mistakes</h3>
        <ul>{TECH_PACK_MISTAKES.map((item) => <li key={item}>{item}</li>)}</ul>
        <Link href="/blog/tech-pack-mistakes-delay-production">Review the complete tech-pack mistakes guide &rarr;</Link>
      </div>
    </section>
  );
}

function CostDetail() {
  const examples = safeExamples();
  return (
    <section className={styles.section} aria-labelledby="abaya-cost-evidence-title">
      <p className="s-tag">Quote evidence</p>
      <h2 id="abaya-cost-evidence-title">Compare the same scope before comparing the number.</h2>
      <p>A supplier price becomes useful only when the product, quantity, inclusions and delivery basis are visible beside it.</p>
      <ResponsiveTable ariaLabel="Abaya manufacturing cost drivers">
        <thead><tr><th scope="col">Cost layer</th><th scope="col">What changes the cost</th><th scope="col">Evidence to request</th></tr></thead>
        <tbody>{COST_DRIVERS.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </ResponsiveTable>
      {examples.length > 0 && <>
        <h3 className={styles.subheading}>Recent guide figures from Zameett projects</h3>
        <p>Owner-confirmed guide figures as of {ABAYA_FACTS.asOf}. They show the stated assumptions only and are not a current quotation.</p>
        <ResponsiveTable ariaLabel="Owner-confirmed Zameett abaya manufacturing guide figures">
          <thead><tr><th scope="col">Garment</th><th scope="col">Fabric</th><th scope="col">Embellishment</th><th scope="col">Quantity</th><th scope="col">Ex-factory guide range</th></tr></thead>
          <tbody>{examples.map((item) => <tr key={`${item.description}-${item.quantity}`}><th scope="row">{item.description}</th><td>{item.fabric || "Not stated"}</td><td>{item.embellishment || "Not stated"}</td><td>{item.quantity}</td><td>{money(item.exFactoryUsdFrom)}–{money(item.exFactoryUsdTo)}</td></tr>)}</tbody>
        </ResponsiveTable>
      </>}
      <AbayaFactsBox include={["moq", "sampling", "bulkLeadTimeWeeks", "paymentTerms"]} />
      <ClusterLinks />
    </section>
  );
}

function MoqDetail() {
  return (
    <section className={styles.section} aria-labelledby="abaya-moq-illustration-title">
      <p className="s-tag">Worked arithmetic illustration</p>
      <h2 id="abaya-moq-illustration-title">Convert the headline total into a style-colour-size matrix.</h2>
      <p><strong>Illustration only — not a Zameett MOQ or recommendation.</strong> One hypothetical style with two colours, four sizes and five units in each size-colour cell produces 1 × 2 × 4 × 5 = 40 garments. A real supplier may apply a different minimum at order, style, colour, material or component level.</p>
      <ResponsiveTable ariaLabel="Hypothetical abaya MOQ arithmetic illustration">
        <thead><tr><th scope="col">One hypothetical style</th><th scope="col">Size 1</th><th scope="col">Size 2</th><th scope="col">Size 3</th><th scope="col">Size 4</th><th scope="col">Row total</th></tr></thead>
        <tbody>{MOQ_ILLUSTRATION.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody>
      </ResponsiveTable>
      <AbayaFactsBox include={["moq", "garmentTypes", "fabrics", "sizeRange"]} />
      <ClusterLinks />
    </section>
  );
}

function ClusterLinks() {
  return (
    <nav className={styles.clusterLinks} aria-label="Connected abaya resources">
      <Link href="/solutions/abaya-tech-pack-designer">Review abaya tech-pack design support</Link>
      <Link href="/solutions/abaya-manufacturer-pakistan">Review abaya development and manufacturing</Link>
      <Link href="/resources/abaya-measurement-spec-template">Download the abaya measurement spec template</Link>
    </nav>
  );
}

export default function AbayaArticleEnhancements({ phase, slug }) {
  if (phase === "answer") {
    if (slug === "abaya-manufacturing-cost") return <CostAnswer />;
    if (slug === "abaya-manufacturer-moq") return <MoqAnswer />;
    return null;
  }

  if (phase !== "detail") return null;
  if (slug === "how-to-create-a-tech-pack-for-abayas") return <MeasurementDetail />;
  if (slug === "abaya-manufacturing-cost") return <CostDetail />;
  if (slug === "abaya-manufacturer-moq") return <MoqDetail />;
  return null;
}
