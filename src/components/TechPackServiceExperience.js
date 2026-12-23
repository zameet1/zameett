import Link from "next/link";
import { TECH_PACK_FAQS } from "@/data/serviceFaqs";
import styles from "./TechPackServiceExperience.module.css";

export { TECH_PACK_FAQS };

const inputs = [
  ["Starting with a sketch?", "Send your sketches or references and describe the garment and fit you want."],
  ["Working from a garment sample?", "Share front, back and detail photos. Include any measurements or fitting notes you want us to work from."],
  ["Updating a tech pack?", "Send the latest version and mark what should stay and what you want to change."],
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
          <h3 id="tech-pack-quote-brief" tabIndex={-1}>What to send for a tech pack quote</h3>
          <ul>
            {inputs.map(([label, detail]) => <li key={label}><strong>{label}</strong> {detail}</li>)}
          </ul>
          <p>
            Include the intended size range and any fabric or artwork details you already have.
            If your UK sample maker uses a measurement template, send it with their preferred units.
            For a base size labelled UK 10, share any target garment measurements or fit references
            you have. We will flag open decisions when we review your brief.
          </p>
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
