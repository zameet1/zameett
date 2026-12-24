import Link from "next/link";
import CoverImage from "@/components/CoverImage";
import ABAYA_FACTS from "@/data/abayaFacts";
import styles from "./AbayaManufacturingAuthority.module.css";

const processSections = [
  ["MOQ and quantity structure", "The quotation should identify whether a minimum applies to the order, style, fabric, colour, motif, trim, label or packaging component. The accepted size-colour matrix is recorded rather than inferred from one headline total."],
  ["Sampling before bulk", "A relevant physical sample and current written specification should be approved before any separate bulk route. The approval records the garment, materials, measurements, workmanship and any open conditions it actually proves."],
  ["Quality checkpoints", "Checks are matched to the product risk and approved reference. They can cover incoming materials, measurements, construction, embellishment, finishing, labelling, packing and the written disposition of a non-conformance."],
  ["Shipping and handover", "Share the destination and the date you need the garments in hand. Ask which costs the quote covers, who books freight and who handles the import. Check the dispatch date separately from the estimated arrival date."],
];

const responsibilities = [
  ["Zameett", "The design, technical-development, coordination or review deliverables named in the written proposal."],
  ["Reviewed suppliers", "Fabric, trims, embellishment, sampling, production, packing or logistics work explicitly assigned to a third party in the proposal."],
  ["The brand", "Timely brief, brand assets, approvals, destination requirements, importer decisions and payment stages stated in the project scope."],
  ["Written approval gates", "The current sample, specification, substitutions, bulk release, quality findings and dispatch conditions recorded for the project."],
];

const quoteInputs = [
  "Latest sketch, reference, sample or tech pack",
  "Number of styles and colours",
  "Proposed size range and quantity by style and colour",
  "Fabric, lining, closure, trim and embellishment direction",
  "Brand labels, packaging and any destination requirements",
  "Delivery destination, target date and known open decisions",
];

function displayList(value, fallback) {
  return Array.isArray(value) && value.filter(Boolean).length ? value.filter(Boolean).join(", ") : fallback;
}

export default function AbayaManufacturingAuthority({ quoteHref }) {
  const shipping = Array.isArray(ABAYA_FACTS.shipping) ? ABAYA_FACTS.shipping.filter(Boolean) : [];
  const ukRoute = shipping.find((item) => /^(uk|united kingdom)$/i.test(String(item?.region || "").trim()));
  const assets = Array.isArray(ABAYA_FACTS.publishableAssets) ? ABAYA_FACTS.publishableAssets.filter(Boolean) : [];

  return (
    <section className={styles.section} aria-labelledby="abaya-manufacturing-specifics-title">
      <div className="inner">
        <div className={`${styles.heading} reveal`}>
          <div>
            <p className={styles.eyebrow}>Abaya manufacturing questions answered</p>
            <h2 id="abaya-manufacturing-specifics-title">What is reviewed before an abaya production quote?</h2>
          </div>
          <p>Send your design and quantities by style and colour. We check fabric, embellishment, trims and packaging with the relevant suppliers, then confirm the project-specific MOQ, sample scope, price and timing before payment.</p>
        </div>

        <div className={styles.scopeGrid}>
          <article className="reveal"><span>Garment</span><h3>{displayList(ABAYA_FACTS.garmentTypes, "Abaya style and fit")}</h3><p>Show the front opening, sleeve shape and hem length. Tell us what the wearer will layer underneath so we can review ease and coverage.</p></article>
          <article className="reveal"><span>Materials</span><h3>{displayList(ABAYA_FACTS.fabrics, "Fabric, lining and finish")}</h3><p>A fabric reference helps us assess drape and opacity. For embroidery or beadwork, mark the placement and approximate size on your sketch.</p></article>
          <article className="reveal"><span>Project coordination</span><h3>{ABAYA_FACTS.location || "Based in Pakistan"}</h3><p>Your proposal identifies the work Zameett will handle and any tasks assigned to suppliers. You can review those responsibilities before payment.</p></article>
        </div>

        <div className={styles.processGrid}>
          {processSections.map(([title, copy], index) => <article className="reveal" style={{ "--reveal-delay": `${index * 50}ms` }} key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
        </div>

        {shipping.length > 0 && <div className={styles.shipping} aria-labelledby="shipping-routes-title">
          <div className="reveal"><p className={styles.eyebrow}>Delivery planning</p><h2 id="shipping-routes-title">Shipping by destination</h2><p>Transit estimates depend on the shipping method. Confirm freight costs, customs, duties, tax and delivery responsibilities for your order.</p></div>
          <dl>{shipping.map((item) => <div className="reveal" key={`${item.region}-${item.method}`}><dt>{item.region}</dt><dd>{[item.method, item.typicalDays != null ? `${item.typicalDays} days` : null].filter(Boolean).join(" · ")}</dd></div>)}</dl>
        </div>}

        <aside className={`${styles.ukBlock} reveal`} aria-labelledby="uk-abaya-delivery">
          <h2 id="uk-abaya-delivery" tabIndex={-1}>Plan sample and bulk delivery to the UK</h2>
          <div className={styles.ukCopy}>
            <p>
              For the sample, share the UK city or postcode and the date you need it for a fitting.
              For finished stock, include the date you need it in hand and any separate delivery
              destination. We review delivery costs and estimated dispatch and arrival dates for
              each stage included in your quote.
            </p>
            {ukRoute && (
              <p>For {ukRoute.method}, {ukRoute.typicalDays != null ? `estimated transit is ${ukRoute.typicalDays} days` : "ask for a transit estimate for your destination"}. {ABAYA_FACTS.sizeRange ? `The published size range is ${ABAYA_FACTS.sizeRange}.` : "The required size range is confirmed from the brand's brief and sample route."} The brand and importer remain responsible for current UK labelling, customs, duties, tax and sale requirements.</p>
            )}
            <Link href={quoteHref} className={`${styles.ukAction} btn btn-burg`}>
              Start an abaya brief <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </aside>

        <div className={styles.responsibility} aria-labelledby="responsibility-title">
          <div className="reveal"><p className={styles.eyebrow}>Who does what</p><h2 id="responsibility-title">Responsibilities are named before payment.</h2></div>
          <dl>{responsibilities.map(([title, copy]) => <div className="reveal" key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
        </div>

        {assets.length > 0 && <div className={styles.assetSection} aria-labelledby="abaya-process-assets-title">
          <div className="reveal"><p className={styles.eyebrow}>Shared with permission</p><h2 id="abaya-process-assets-title">Abaya development and sample references.</h2></div>
          <div>{assets.slice(0, 5).map((asset, index) => <figure className="reveal" key={asset}><div><CoverImage src={asset} alt={`Abaya development reference ${index + 1}`} sizes="(max-width: 760px) 100vw, 33vw" /></div><figcaption>Abaya development detail {index + 1}</figcaption></figure>)}</div>
        </div>}
        {/* TODO(owner): supply permission-cleared development, sample and process photographs for this page. */}

        <div className={styles.quote} aria-labelledby="abaya-quote-inputs-title">
          <div className="reveal"><p className={styles.eyebrow}>What to send for a quote</p><h2 id="abaya-quote-inputs-title">Send the known decisions and mark the open ones.</h2><p>Unknown details can stay open for review. Zameett confirms capability, responsibilities, sample route, MOQ basis, price, timing, assumptions and exclusions before payment.</p></div>
          <ul>{quoteInputs.map((item) => <li className="reveal" key={item}>{item}</li>)}</ul>
        </div>

        <nav className={`${styles.links} reveal`} aria-label="Connected abaya planning resources">
          <Link href="/blog/abaya-manufacturing-cost">Understand abaya manufacturing cost</Link>
          <Link href="/blog/abaya-manufacturer-moq">Plan project-specific abaya MOQ</Link>
          <Link href="/blog/complete-abaya-manufacturing-process">Follow the complete abaya manufacturing process</Link>
          <Link href="/solutions/abaya-tech-pack-designer">Prepare an abaya tech pack</Link>
          <Link href="/resources/abaya-measurement-spec-template">Use the free abaya measurement template</Link>
          <Link href={quoteHref}>Send an abaya project brief</Link>
        </nav>
      </div>
    </section>
  );
}
