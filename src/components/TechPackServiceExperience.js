import Link from "next/link";
import styles from "./TechPackServiceExperience.module.css";

const inputs = [
  "A sketch, reference images or an existing tech pack",
  "The garment type, intended customer and size range",
  "Any fabric, artwork or supplier details you already have",
];

const deliverables = [
  ["01", "Technical flats", "Front and back drawings show seams, openings and other details. We add close-ups where needed."],
  ["02", "Construction notes", "Notes explain how to join panels, finish edges and attach closures."],
  ["03", "Bill of materials", "A list of fabrics, lining, trims, labels and hardware, with supplier references where known."],
  ["04", "Measurement sheet", "A chart shows where to measure the garment and the target values for the agreed sizes."],
  ["05", "Artwork placement", "Notes show where prints, embroidery, logos or embellishments go, with scale and colour where needed."],
  ["06", "Final files", "You get a final PDF. The proposal lists any editable source files included in your package."],
];

const steps = [
  ["01", "Brief review", "We review the garment, customer, references and files you already have."],
  ["02", "Agree the scope", "We confirm the pages, formats, estimated timing, revision rounds and exclusions before payment."],
  ["03", "Draw and document", "We turn the approved design into flats, measurements and material notes."],
  ["04", "Review and hand over", "We apply agreed feedback, check the files and send the final pack."],
];

export const TECH_PACK_FAQS = [
  {
    question: "What can a Zameett fashion tech pack include?",
    answer: "A pack can include technical flats, construction notes, a bill of materials and a measurement sheet. We can add colourways, artwork, labels, packaging notes and a revision record where needed. We confirm the pages and formats before payment.",
  },
  {
    question: "Can a UK clothing brand use the files with its own manufacturer?",
    answer: "Yes. Zameett works remotely from Pakistan with UK and international brands. You can share the approved files with your own UK or overseas manufacturer. Send us their template, measurement method and file requirements before final export.",
  },
  {
    question: "What should I send before requesting a tech-pack quotation?",
    answer: "Send the garment type, a sketch or references, and the customer and size range you have in mind. Include any known fabrics, branding and artwork. Tell us where you plan to sell and share any supplier requirements you have. We will flag the open decisions when we review your brief.",
  },
  {
    question: "Does a tech-pack package include sampling or manufacturing?",
    answer: "Not unless those stages are explicitly included in a written proposal. Physical sampling, pattern development, grading, sourcing and manufacturing are separate services and decisions.",
  },
  {
    question: "Does Zameett sell sewing patterns or grading as standalone services?",
    answer: "No. Zameett does not advertise sewing-pattern development or grading as standalone services. Where they are relevant to a wider approved development route, responsibilities and deliverables must be confirmed in writing.",
  },
  {
    question: "How are revisions and final file formats handled?",
    answer: "Your proposal lists the revision rounds, how to send feedback and the files you will receive. We apply your agreed changes to the current version. You receive the final PDF and any source files listed in the proposal.",
  },
];

export default function TechPackServiceExperience() {
  return (
    <section className={styles.experience} aria-labelledby="tech-pack-service-experience-title">
      <div className={`${styles.intro} reveal`}>
        <div>
          <p className={styles.eyebrow}>Design &amp; technical development</p>
          <h2 id="tech-pack-service-experience-title">What your tech pack can include</h2>
        </div>
        <p>
          The pages depend on your garment and its next step. For a quote, your supplier needs details that
          affect cost, such as fabric and trims. For a first sample, they also need to know how to make and
          measure the garment.
        </p>
      </div>

      <div className={styles.exchange}>
        <article className={`${styles.briefCard} reveal`}>
          <span className={styles.cardLabel}>Your project brief</span>
          <h3>What to send for a quote</h3>
          <ul>{inputs.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>Send what you have. We will flag what needs a decision when we review your brief.</p>
          <Link href="/contact?service=fashion-tech-packs#project-brief-form">
            Send your brief <span aria-hidden="true">&rarr;</span>
          </Link>
        </article>

        <div className={styles.deliverableGrid} aria-label="Typical fashion tech pack deliverables">
          {deliverables.map(([number, title, description], index) => (
            <article className={`${styles.deliverableCard} reveal`} style={{ "--reveal-delay": `${index * 55}ms` }} key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={`${styles.scopeNote} reveal`}>
        <strong>Scope and specialist services</strong>
        <p>
          Sampling, manufacturing, sewing-pattern development and grading each need written agreement.
          Your manufacturer confirms the quote and what they can make. For an abaya project, see our{" "}
          <Link href="/solutions/abaya-tech-pack-designer">abaya tech pack design service</Link>.
          For a reusable document your team can fill in, see our{" "}
          <Link href="/solutions/editable-fashion-tech-pack-template">custom editable tech pack templates</Link>.
        </p>
      </div>

      <div className={styles.process}>
        <div className={`${styles.processHeading} reveal`}>
          <p className={styles.eyebrow}>Project process</p>
          <h2>From your brief to the final tech pack</h2>
        </div>
        <div className={styles.processGrid}>
          {steps.map(([number, title, description], index) => (
            <article className={`${styles.processCard} reveal`} style={{ "--reveal-delay": `${index * 65}ms` }} key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
