import Link from "next/link";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import TrackedDownloadLink from "@/components/TrackedDownloadLink";
import ResourceUpdatesForm from "@/components/ResourceUpdatesForm";
import AbayaClusterLinks from "@/components/AbayaClusterLinks";
import { ABAYA_TEMPLATE_PATH as pagePath } from "@/data/abayaCluster";
import { briefHref } from "@/lib/briefLinks";
import { ORGANIZATION_ID, absoluteUrl, createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

const xlsxPath = "/resources/abaya-measurement-spec-template.xlsx?v=20261213";
const pdfPath = "/resources/abaya-measurement-spec-template.pdf?v=20261213";
const title = "Free Abaya Measurement Spec Template (XLSX & PDF)";
const description = "Download a free blank abaya measurement specification template and learn how to define garment points of measure for sampling and supplier handoff.";

export const metadata = createPageMetadata({
  title,
  description,
  path: pagePath,
  image: { url: "/images/techpack.jpeg", width: 896, height: 1195, alt: "Abaya measurement specification planning resource" },
});

const pomRows = [
  ["A01", "Full length from high point shoulder", "High point shoulder beside the neckline to the intended lowest hem point.", "Vertical HPS-to-hem line"],
  ["A02", "Shoulder width", "Defined shoulder or sleeve-join point to the matching point across the back.", "Horizontal back-shoulder line"],
  ["A03", "Chest / bust", "Straight across the designated chest line; state half or full basis.", "Horizontal line at named chest level"],
  ["A04", "Sleeve length", "Named construction start point to the finished sleeve edge.", "Upper-sleeve dimension line"],
  ["A05", "Bicep", "Across the sleeve at the designated upper-arm line without stretching.", "Cross-sleeve line"],
  ["A06", "Cuff opening", "Finished sleeve opening edge to edge; note any closure or elastic.", "Line across finished cuff"],
  ["A07", "Neck width", "Between the approved neck-and-shoulder reference points.", "Horizontal neckline line"],
  ["A08", "Front neck drop", "High-point-shoulder level to the lowest centre-front neckline point.", "Centre-front vertical line"],
  ["A09", "Back neck drop", "High-point-shoulder level to the lowest centre-back neckline point.", "Centre-back vertical line"],
  ["A10", "Hem sweep", "Along the flat finished hem; state half or complete opening basis.", "Dimension along hem edge"],
  ["A11", "Front opening length", "Approved neckline start to the finished end of the opening or placket.", "Centre-front opening line"],
  ["A12", "Slit height", "Finished hem to the top of the slit along its seam or opening edge.", "Vertical line beside slit"],
  ["A13", "Hood dimensions, when relevant", "Define the hood reference points, then record each height, width or opening separately.", "Separate hood detail"],
];

const fillSteps = [
  ["Identify the garment and revision", "Complete the style code, garment type, base size, units, sample stage, document status and current revision before entering values."],
  ["Choose construction-specific points", "Keep only the rows that apply, add any missing product-specific point and define an exact start and end point for each."],
  ["Confirm the measuring method", "State how the garment lies, whether width values are half or full, and which approved flat or detail shows the location."],
  ["Enter approved values and tolerances", "Use the approved sample and project-specific technical decisions. Leave a value blank when it has not been confirmed."],
  ["Record the sample review", "Measure by the same method, log each accepted change, update the revision and remove superseded files from the handoff."],
];

const gradingPrinciples = [
  ["Start from an approved base size", "A size range should not be created from an unapproved sample or an assumed body chart."],
  ["Change only the points that need to change", "Length, chest, sleeve, opening and sweep can follow different product-specific logic."],
  ["Review the complete silhouette", "Proportion, coverage, movement, layering and embellishment placement still need physical sample review."],
  ["Do not copy generic increments", "Grading increments and tolerances depend on the product, fit intent, fabric, construction and approved development route."],
];

const factoryUses = [
  ["Quotation", "The supplier sees the size scope, construction context and open decisions that may affect the proposed route."],
  ["Sample preparation", "The sample room has named finished-garment targets and one measuring method for the current style."],
  ["Sample review", "Brand and supplier can record actual findings against the same points instead of comparing informal notes."],
  ["Approved handoff", "The current revision, sample reference, values, tolerances and conditions stay connected before a separate bulk approval."],
];

const faqs = [
  ["Is this an abaya size chart?", "No. It is a blank measurement-specification framework. The size labels, finished-garment values, increments and tolerances must be set for the actual product and approved development route."],
  ["Does the template include standard abaya measurements?", "No values are prefilled because there is no responsible universal abaya measurement set. The template supplies common point names and methods so the project can record its own approved values."],
  ["Can I change the size columns?", "Yes. Rename, remove or add columns to match the agreed size scope. Keep one unit system and state whether each width is recorded as a half or full measurement."],
  ["How should I set tolerances?", "Set tolerances only after the fabric, construction, fit intent, measuring method and production capability are reviewed. A tolerance is an acceptance rule, not a substitute for an approved target value."],
  ["Does this replace a sewing pattern or grading service?", "No. The file records finished-garment measurements and revision controls. It is not a sewing pattern, standalone grading service, fit approval or production release."],
  ["Can Zameett complete the sheet for my abaya?", "Zameett can review an abaya tech-pack scope that includes measurement specifications where agreed. The written proposal confirms inputs, pages, size scope, revisions, files, timing and price before payment."],
];

function MeasurementDiagram() {
  return (
    <figure className={styles.diagram}>
      <svg viewBox="0 0 500 720" role="img" aria-labelledby="abaya-diagram-title abaya-diagram-desc">
        <title id="abaya-diagram-title">Generic abaya flat with point-of-measure markers</title>
        <desc id="abaya-diagram-desc">A schematic front flat shows length, shoulder, chest, sleeve, front opening, slit and hem sweep markers. It contains no measurement values.</desc>
        <rect width="500" height="720" rx="26" fill="#fffdf9" />
        <path d="M210 98 L174 130 L104 164 L54 300 L105 324 L146 238 L132 624 L368 624 L354 238 L395 324 L446 300 L396 164 L326 130 L290 98 Q250 122 210 98Z" fill="#f5ece2" stroke="#4a0e2b" strokeWidth="5" />
        <path d="M250 115 L250 608" stroke="#b98735" strokeWidth="3" strokeDasharray="8 8" />
        <path d="M216 100 Q250 145 284 100" fill="none" stroke="#4a0e2b" strokeWidth="4" />
        <path d="M133 623 Q250 658 367 623" fill="none" stroke="#4a0e2b" strokeWidth="4" />
        <g stroke="#b98735" strokeWidth="3" fill="none">
          <path d="M191 82 L309 82" /><path d="M191 72 L191 92 M309 72 L309 92" />
          <path d="M116 250 L384 250" /><path d="M116 240 L116 260 M384 240 L384 260" />
          <path d="M462 156 L462 624" /><path d="M452 156 L472 156 M452 624 L472 624" />
          <path d="M326 130 L438 301" /><path d="M318 136 L334 124 M430 307 L446 295" />
          <path d="M132 647 L368 647" /><path d="M132 637 L132 657 M368 637 L368 657" />
          <path d="M250 135 L250 418" /><path d="M240 135 L260 135 M240 418 L260 418" />
          <path d="M368 624 L368 488" /><path d="M358 624 L378 624 M358 488 L378 488" />
        </g>
        <g fill="#4a0e2b" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="700">
          <text x="226" y="65">A02</text><text x="187" y="236">A03</text><text x="470" y="396">A01</text><text x="386" y="215">A04</text><text x="226" y="681">A10</text><text x="262" y="290">A11</text><text x="380" y="555">A12</text>
        </g>
        <text x="250" y="704" textAnchor="middle" fill="#675b61" fontFamily="Arial, sans-serif" fontSize="13">Schematic only — no standard values or tolerances</text>
      </svg>
      <figcaption>The diagram shows where several points can be labelled on a generic front flat. The actual construction decides which view, start point, end point and measurement basis belongs in the specification.</figcaption>
    </figure>
  );
}

export default function AbayaMeasurementSpecTemplatePage() {
  const pageUrl = absoluteUrl(pagePath);
  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": ["CreativeWork", "DigitalDocument"],
    "@id": `${pageUrl}#template`,
    name: title,
    description,
    url: pageUrl,
    isAccessibleForFree: true,
    inLanguage: "en-GB",
    creator: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    encoding: [
      { "@type": "MediaObject", contentUrl: absoluteUrl("/resources/abaya-measurement-spec-template.xlsx"), encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
      { "@type": "MediaObject", contentUrl: absoluteUrl("/resources/abaya-measurement-spec-template.pdf"), encodingFormat: "application/pdf" },
    ],
  };
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${pageUrl}#how-to`,
    name: "How to complete the abaya measurement specification template",
    description: "Use the visible five-step workflow to prepare a blank abaya measurement specification for sample review.",
    url: `${pageUrl}#how-to-fill`,
    step: fillSteps.map(([name, text], index) => ({ "@type": "HowToStep", position: index + 1, name, text, url: `${pageUrl}#fill-step-${index + 1}` })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };

  return (
    <>
      <JsonLd data={creativeWorkSchema} />
      <JsonLd data={howToSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={createBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Resources", path: "/blog" }, { name: "Abaya Measurement Spec Template", path: pagePath }])} />
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={`inner ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.crumb}><Link href="/">Home</Link><span>/</span><Link href="/blog">Resources</Link><span>/</span>Abaya Measurement Spec Template</p>
              <p className={styles.eyebrow}>Free download · No email required</p>
              <h1>Abaya Measurement Spec Template <em>for a clearer sample handoff.</em></h1>
              <p className={styles.lede}>Record your abaya’s measurements, sizes, tolerances and sample revisions in one place. Start with the blank Excel workbook or print the PDF to mark up a sample by hand.</p>
              <div className={styles.actions}>
                <TrackedDownloadLink className="btn btn-gold" href={xlsxPath} fileName="Zameett-Abaya-Measurement-Spec-Template.xlsx" linkLocation="resource_hero" resourceName="abaya_measurement_spec_template_xlsx">Download Editable XLSX</TrackedDownloadLink>
                <TrackedDownloadLink className="btn btn-outline-ivory" href={pdfPath} fileName="Zameett-Abaya-Measurement-Spec-Template.pdf" linkLocation="resource_hero" resourceName="abaya_measurement_spec_template_pdf">Download Print PDF</TrackedDownloadLink>
              </div>
              <Link className={styles.quoteLink} href={briefHref(pagePath)}>Request an abaya tech pack quote <span aria-hidden="true">→</span></Link>
            </div>
            <MeasurementDiagram />
          </div>
        </header>

        <section className={styles.pom} id="points-of-measure" aria-labelledby="pom-title">
          <div className="inner">
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Points of measure</p><h2 id="pom-title">Define the method before entering <em>the number.</em></h2></div><p>A point name alone is not enough. The specification should tell the reader how the garment lies, where the measurement starts and ends, and whether a width is recorded as a half or full value.</p></div>
            <div className={styles.tableScroll} tabIndex="0" role="region" aria-label="Abaya points of measure guide"><table><thead><tr><th scope="col">Code</th><th scope="col">Point</th><th scope="col">General method</th><th scope="col">Flat reference</th></tr></thead><tbody>{pomRows.map((row) => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
            <p className={styles.scopeNote}><strong>Important:</strong> these methods are general guidance, not an approved size chart. Construction-specific points, measurement values and tolerances must be reviewed for the actual garment.</p>
          </div>
        </section>

        <section className={styles.fill} id="how-to-fill" aria-labelledby="fill-title">
          <div className="inner">
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Five-step workflow</p><h2 id="fill-title">How to fill the sheet without creating <em>conflicting versions.</em></h2></div><p>Keep one current document, one named sample stage and one written record of accepted changes.</p></div>
            <ol className={styles.steps}>{fillSteps.map(([name, text], index) => <li id={`fill-step-${index + 1}`} key={name}><span>0{index + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}</ol>
          </div>
        </section>

        <section className={styles.grading} aria-labelledby="grading-title">
          <div className="inner">
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Planning a size range</p><h2 id="grading-title">Start with <em>one approved fit.</em></h2></div><p>Use the blank size columns to record the finished measurements for each size. Agree how each point changes with your technical team before filling in the next column.</p></div>
            <div className={styles.cardGrid}>{gradingPrinciples.map(([name, text], index) => <article key={name}><span>0{index + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div>
          </div>
        </section>

        <section className={styles.factory} aria-labelledby="factory-title">
          <div className="inner">
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Supplier use</p><h2 id="factory-title">How a factory uses a measurement specification.</h2></div><p>The sheet supports quotation, sample preparation and review. It becomes part of an approved production handoff only when the project team confirms the current garment, sample, values, tolerances and revision.</p></div>
            <div className={styles.cardGrid}>{factoryUses.map(([name, text], index) => <article key={name}><span>0{index + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div>
          </div>
        </section>

        <section className={styles.download} aria-labelledby="download-title">
          <div className="inner">
            <div><p className={styles.eyebrow}>Use the blank template</p><h2 id="download-title">Choose the editable workbook or print sheet.</h2><p>Both versions are free and ungated. The workbook includes Measurement Spec, Garment Details and Instructions sheets; the PDF contains a print-friendly project-details page and measurement table.</p></div>
            <div className={styles.downloadButtons}><TrackedDownloadLink className="btn btn-gold" href={xlsxPath} fileName="Zameett-Abaya-Measurement-Spec-Template.xlsx" linkLocation="resource_download_section" resourceName="abaya_measurement_spec_template_xlsx">Download XLSX</TrackedDownloadLink><TrackedDownloadLink className="btn btn-outline-ivory" href={pdfPath} fileName="Zameett-Abaya-Measurement-Spec-Template.pdf" linkLocation="resource_download_section" resourceName="abaya_measurement_spec_template_pdf">Download PDF</TrackedDownloadLink></div>
          </div>
        </section>

        <section className={styles.quote} aria-labelledby="abaya-quote-title">
          <div className="inner">
            <div>
              <h2 id="abaya-quote-title">Need a tech pack for your abaya?</h2>
              <p>Start with a sketch or a reference photo. If you’ve started the sheet, attach a PDF or share a link to the workbook. We’ll confirm the scope, fee and timing in writing before payment.</p>
            </div>
            <Link className="btn btn-burg" href={briefHref(pagePath)}>Request a tech pack quote <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className={styles.updates} aria-labelledby="updates-title"><div className="inner"><div><p className={styles.eyebrow}>Optional updates</p><h2 id="updates-title">Get notified when this resource is improved.</h2><p>Leave your email only if you’d like to hear about updates to the template.</p></div><ResourceUpdatesForm /></div></section>

        <section className={styles.faq} aria-labelledby="resource-faq-title"><div className="inner"><p className={styles.eyebrow}>Frequently asked questions</p><h2 id="resource-faq-title">Using the abaya measurement template</h2><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>

        <AbayaClusterLinks currentPath={pagePath} />
      </main>
      <Footer />
    </>
  );
}
