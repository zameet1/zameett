import Link from "next/link";
import CoverImage from "@/components/CoverImage";
import { TALA_MAHJ_REFERENCE } from "@/data/caseStudies";
import styles from "./TalaPortfolioFeature.module.css";

export default function TalaPortfolioFeature() {
  const reference = TALA_MAHJ_REFERENCE;

  return (
    <section className={styles.section} aria-labelledby="tala-portfolio-feature">
      <div className={`inner ${styles.inner}`}>
        <div className={styles.media}>
          <CoverImage
            src={reference.heroImage.src}
            alt={reference.heroImage.alt}
            sizes="(max-width: 900px) 100vw, 48vw"
            draggable={false}
          />
          <span className={styles.badge}>Shared with permission</span>
        </div>
        <div className={styles.copy}>
          <p className="s-tag">{reference.eyebrow}</p>
          <h2 id="tala-portfolio-feature">
            Tala’s <em>mahjong mats.</em>
          </h2>
          <p className={styles.description}>{reference.description}</p>
          <dl className={styles.proof}>
            <div>
              <dt>Scale</dt>
              <dd>Open lattice and fine stems</dd>
            </div>
            <div>
              <dt>Colour</dt>
              <dd>Jade tiles against pale fabric</dd>
            </div>
            <div>
              <dt>Placement</dt>
              <dd>Flowers along the fringed edge</dd>
            </div>
          </dl>
          <div className={styles.actions}>
            <Link className="btn btn-gold" href={reference.path}>
              View Tala’s gallery <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="btn btn-outline-ivory"
              href="/contact?service=custom-textile-patterns#get-in-touch"
            >
              Discuss your project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
