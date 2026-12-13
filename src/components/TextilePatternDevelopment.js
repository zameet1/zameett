import Link from "next/link";
import { TALA_MAHJ_REFERENCE } from "@/data/caseStudies";
import { TEXTILE_PATTERN_FAQS } from "@/data/serviceFaqs";
import styles from "./ModestWearDevelopment.module.css";

export { TEXTILE_PATTERN_FAQS };

const categories = [
  ["01", "Seamless repeats", "Continuous artwork for printed yardage, developed with a controlled repeat tile, physical scale and garment use in mind."],
  ["02", "Placement prints", "Artwork positioned for a defined front, back, sleeve, border or other garment panel, with dimensions agreed for the intended product."],
  ["03", "Scarves & accessories", "Square, rectangular or border-led compositions for scarves and coordinated fashion accessories, reviewed at their intended proportions."],
  ["04", "Collection colourways", "Approved palette variations and coordinated print directions for capsules that need a consistent visual language across products."],
];

const deliverables = [
  "Original motif and composition development",
  "Seamless repeat tile or defined placement artwork",
  "Agreed physical scale and artwork dimensions",
  "Approved colour references and scoped colourways",
  "Production preview or placement reference",
  "Final export files in the agreed supplier format",
  "Layered source files where named in the proposal",
  "Revision and final-approval record",
];

const process = [
  ["01", "Brief & print route", "We review the product, brand direction, references, fabric, print method, target scale, colour needs and supplier requirements. A seamless repeat or placement route is then confirmed."],
  ["02", "Concept direction", "The written scope defines concept count, complexity, colourways, revision rounds, delivery schedule, source files and exclusions before payment."],
  ["03", "Develop & review", "Motifs, composition, repeat or placement and colour are developed against the approved direction. Feedback is supplied as consolidated revision rounds."],
  ["04", "Prepare handoff", "After artwork approval, scale, repeat or placement references and agreed files are prepared for the selected workflow. The printer remains responsible for strike-off and production validation."],
];

export default function TextilePatternDevelopment() {
  return (
    <section className={styles.section} id="textile-pattern-development" aria-labelledby="textile-pattern-development-title">
      <div className="inner">
        <div className={`${styles.heading} reveal`}>
          <div><p className={styles.eyebrow}>Artwork built for a real product</p><h2 id="textile-pattern-development-title">Choose the right print structure before drawing begins.</h2></div>
          <p>A strong textile concept must also work at physical scale, repeat cleanly or sit correctly on a garment panel, and move into the selected supplier workflow without avoidable ambiguity.</p>
        </div>

        <div className={styles.categoryGrid}>
          {categories.map(([number, title, description], index) => <article className={`${styles.categoryCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>

        <div className={`${styles.scopePanel} reveal`}>
          <div><p className={styles.eyebrow}>Possible artwork deliverables</p><h2>Defined for the repeat, placement and supplier handoff.</h2><p>Only deliverables stated in the written proposal are included. Garment design, tech packs, physical printing, strike-offs, sampling and manufacturing remain separate unless explicitly quoted.</p></div>
          <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>

        <div className={styles.process} id="textile-design-process">
          <div className={`${styles.processHeading} reveal`}><p className={styles.eyebrow}>Four-step process</p><h2>Brief, direct, refine, then prepare the files.</h2></div>
          <div className={styles.processGrid}>{process.map(([number, title, description], index) => <article className={`${styles.processCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>

        <div className={`${styles.quote} reveal`}>
          <div><span>Published packages or custom quotation</span><h2>Complexity and handoff requirements define the scope.</h2></div>
          <div>
            <p>Use a published package for standard-complexity artwork with a complete brief. For a coordinated collection, complex engineered placement, extra colourways or unusual supplier requirements, request a tailored review before payment.</p>
            <div>
              <Link href="/services/fashion-tech-packs">Add garment technical development</Link>
              <Link href="/pricing#pricing-tab-custom-print">Review textile pricing</Link>
              <Link href={TALA_MAHJ_REFERENCE.path}>View Tala&apos;s textile portfolio</Link>
              <Link href="/blog/prepare-textile-print-for-production">Prepare artwork for production</Link>
              <Link href="/contact?service=custom-textile-patterns#get-in-touch">Request an artwork review <span aria-hidden="true">&rarr;</span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
