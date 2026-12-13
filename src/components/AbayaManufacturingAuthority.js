import Link from "next/link";
import CoverImage from "@/components/CoverImage";
import ABAYA_FACTS from "@/data/abayaFacts";
import styles from "./AbayaManufacturingAuthority.module.css";

const processSections = [
  ["MOQ and quantity structure", "The quotation should identify whether a minimum applies to the order, style, fabric, colour, motif, trim, label or packaging component. The accepted size-colour matrix is recorded rather than inferred from one headline total."],
  ["Sampling before bulk", "A relevant physical sample and current written specification should be approved before any separate bulk route. The approval records the garment, materials, measurements, workmanship and any open conditions it actually proves."],
  ["Quality checkpoints", "Checks are matched to the product risk and approved reference. They can cover incoming materials, measurements, construction, embellishment, finishing, labelling, packing and the written disposition of a non-conformance."],
  ["Shipping and handover", "The proposal states the delivery basis, packing route, dispatch evidence and the responsibilities of the brand, supplier, freight parties and importer. Transit is not published until a route is owner-confirmed."],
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

export default function AbayaManufacturingAuthority() {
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
          <p>Product, materials, quantity, sampling, approvals and supplier responsibilities are reviewed together. Zameett does not claim one universal MOQ, price, lead time or in-house route for every garment.</p>
        </div>

        <div className={styles.scopeGrid}>
          <article className="reveal"><span>Garment types developed</span><h3>{displayList(ABAYA_FACTS.garmentTypes, "Abaya and modest-wear project scope is confirmed from the actual brief.")}</h3><p>Only owner-confirmed adjacent garment types will be published here.</p></article>
          <article className="reveal"><span>Fabrics and embellishment</span><h3>{displayList(ABAYA_FACTS.fabrics, "Fabric and lining are selected for the approved silhouette, coverage, drape and finish.")}</h3><p>Embroidery, beadwork, print or another specialist process is sampled and assigned to the stated supplier route.</p></article>
          <article className="reveal"><span>Location</span><h3>{ABAYA_FACTS.location || "Pakistan-based project review"}</h3><p>{ABAYA_FACTS.location ? `The owner has confirmed ${ABAYA_FACTS.location} for publication.` : "A city will not be claimed on this page until the owner confirms it for the manufacturing route."}</p></article>
        </div>

        <div className={styles.processGrid}>
          {processSections.map(([title, copy], index) => <article className="reveal" style={{ "--reveal-delay": `${index * 50}ms` }} key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
        </div>

        {shipping.length > 0 && <div className={styles.shipping} aria-labelledby="shipping-routes-title">
          <div className="reveal"><p className={styles.eyebrow}>Owner-confirmed shipping guides</p><h2 id="shipping-routes-title">Shipping to the UK, GCC and US.</h2><p>Guide transit information is tied to the named method and confirmation date. Freight cost, customs, duties, tax, importer and final delivery remain project-specific.</p></div>
          <dl>{shipping.map((item) => <div className="reveal" key={`${item.region}-${item.method}`}><dt>{item.region}</dt><dd>{[item.method, item.typicalDays != null ? `${item.typicalDays} days` : null].filter(Boolean).join(" · ")}</dd></div>)}</dl>
        </div>}

        {ukRoute && <aside className={`${styles.ukBlock} reveal`}>
          <p className={styles.eyebrow}>For UK brands</p>
          <h2>Confirm sizing, approved files and the shipping basis before bulk.</h2>
          <p>The owner-confirmed guide route is {ukRoute.method}{ukRoute.typicalDays != null ? ` with a typical transit guide of ${ukRoute.typicalDays} days` : ""}. {ABAYA_FACTS.sizeRange ? `The published size range is ${ABAYA_FACTS.sizeRange}.` : "The required size range is confirmed from the brand's brief and sample route."} The brand and importer remain responsible for current UK labelling, customs, duties, tax and sale requirements.</p>
        </aside>}

        <div className={styles.responsibility} aria-labelledby="responsibility-title">
          <div className="reveal"><p className={styles.eyebrow}>Who does what</p><h2 id="responsibility-title">Responsibilities are named before payment.</h2></div>
          <dl>{responsibilities.map(([title, copy]) => <div className="reveal" key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
        </div>

        {assets.length > 0 && <div className={styles.assetSection} aria-labelledby="abaya-process-assets-title">
          <div className="reveal"><p className={styles.eyebrow}>Permission-cleared evidence</p><h2 id="abaya-process-assets-title">Abaya development and sample references.</h2></div>
          <div>{assets.slice(0, 5).map((asset, index) => <figure className="reveal" key={asset}><div><CoverImage src={asset} alt={`Permission-cleared abaya development reference ${index + 1}`} sizes="(max-width: 760px) 100vw, 33vw" /></div><figcaption>Owner-confirmed publication asset {index + 1}; the private project scope is not expanded.</figcaption></figure>)}</div>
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
          <Link href="/contact?service=abaya-manufacturer-pakistan&source_page=%2Fsolutions%2Fabaya-manufacturer-pakistan#get-in-touch">Send an abaya project brief</Link>
        </nav>
      </div>
    </section>
  );
}
