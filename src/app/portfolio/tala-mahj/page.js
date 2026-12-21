import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import CoverImage from "@/components/CoverImage";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { TALA_MAHJ_REFERENCE } from "@/data/caseStudies";
import { briefHref } from "@/lib/briefLinks";
import {
  ORGANIZATION_ID,
  SITE_URL,
  absoluteUrl,
  createPageMetadata,
} from "@/lib/seo";
import styles from "./talaMahj.module.css";

const reference = TALA_MAHJ_REFERENCE;
const displayedImages = [reference.heroImage, ...reference.gallery];

export const metadata = createPageMetadata({
  title: reference.title,
  description: reference.description,
  path: reference.path,
  image: {
    url: reference.heroImage.src,
    width: reference.heroImage.width,
    height: reference.heroImage.height,
    alt: reference.heroImage.alt,
  },
});

const referenceSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}${reference.path}#webpage`,
  url: `${SITE_URL}${reference.path}`,
  name: reference.title,
  description: reference.description,
  inLanguage: "en-GB",
  dateModified: "2026-12-21",
  isPartOf: {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/portfolio#webpage`,
    url: `${SITE_URL}/portfolio`,
    name: "Zameett Portfolio",
  },
  publisher: { "@id": ORGANIZATION_ID },
  about: {
    "@type": "Brand",
    name: reference.clientName,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    contentUrl: absoluteUrl(reference.heroImage.src),
    caption: reference.heroImage.caption,
    creditText: "Tala; displayed by Zameett with client permission.",
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: displayedImages.length,
    itemListElement: displayedImages.map((image, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "ImageObject",
        contentUrl: absoluteUrl(image.src),
        name: image.title,
        caption: image.caption,
        creditText: "Tala; displayed by Zameett with client permission.",
      },
    })),
  },
};

export default function TalaMahjPortfolioPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: "Tala", path: reference.path },
        ]}
      />
      <JsonLd data={referenceSchema} />
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={`inner ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.breadcrumb}>
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/portfolio">Portfolio</Link>
                <span aria-hidden="true">/</span>
                Tala
              </p>
              <p className={styles.eyebrow}>{reference.eyebrow}</p>
              <h1>
                Tala’s mahjong <em>mat prints.</em>
              </h1>
              <p className={styles.intro}>{reference.description}</p>
              <div className={styles.heroActions}>
                <a className="btn btn-gold" href="#published-visuals">
                  View the gallery <span aria-hidden="true">↓</span>
                </a>
                <Link
                  className="btn btn-outline-ivory"
                  href={briefHref(reference.path)}
                >
                  Discuss a textile project
                </Link>
              </div>
            </div>

            <figure className={styles.heroMedia}>
              <CoverImage
                src={reference.heroImage.src}
                alt={reference.heroImage.alt}
                width={reference.heroImage.width}
                height={reference.heroImage.height}
                fill={false}
                sizes="(max-width: 900px) 100vw, 48vw"
                preload
                draggable={false}
              />
              <figcaption>
                <span>{reference.heroImage.title}</span>
                <strong>Shared with permission</strong>
              </figcaption>
            </figure>
          </div>
        </header>

        <section
          className={styles.visualSection}
          id="published-visuals"
          aria-labelledby="published-visuals-heading"
        >
          <div className="inner">
            <div className={styles.sectionHeader}>
              <div>
                <p className="s-tag">Tala gallery</p>
                <h2 className="s-title" id="published-visuals-heading">
                  Patterns <em>in play.</em>
                </h2>
              </div>
              <p id="verified-evidence">
                {reference.permissionNote} {reference.scopeNote}
              </p>
            </div>

            <div className={styles.visualGrid}>
              {reference.gallery.map((image) => (
                <figure className={styles.visualCard} key={image.src}>
                  <div className={styles.visualImage}>
                    <CoverImage
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      fill={false}
                      sizes="(max-width: 800px) 100vw, 42vw"
                      draggable={false}
                    />
                  </div>
                  <figcaption>
                    <span>{image.videoStill && "Video still · "}{image.publishedDate}</span>
                    <h3>{image.title}</h3>
                    <p>{image.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.sourcesSection} aria-labelledby="portfolio-record-heading">
          <div className="inner">
            <div className={styles.sectionHeader}>
              <div>
                <p className="s-tag">Your print brief</p>
                <h2 className="s-title" id="portfolio-record-heading">
                  What should your <em>print do?</em>
                </h2>
              </div>
              <p>
                A sketch or a few notes can explain how a pattern should work on
                your product. Start with these three decisions.
              </p>
            </div>
            <div className={styles.sourceGrid}>
              <article className="reveal">
                <span>01 · Scale</span>
                <h3>How big is the motif?</h3>
                <p>
                  Share the product dimensions. Mark the size of one flower or
                  the space between two lines, even roughly.
                </p>
              </article>
              <article className="reveal">
                <span>02 · Placement</span>
                <h3>Where does it sit?</h3>
                <p>
                  Mark any borders, seams or areas to leave clear. A border
                  that turns a corner needs a different layout from a repeat
                  that runs across the fabric.
                </p>
              </article>
              <article className="reveal">
                <span>03 · Colour</span>
                <h3>What sits beside it?</h3>
                <p>
                  Show us the trims, accessories or other pieces in the range.
                  Tell us which colours should match and which should stand out.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.nextSection} aria-labelledby="related-textile-support">
          <div className={`inner ${styles.nextGrid}`}>
            <div>
              <p className="s-tag">Textile print design</p>
              <h2 className="s-title" id="related-textile-support">
                Planning your <em>own print?</em>
              </h2>
              <p className={styles.nextCopy}>
                Send what you have so far. We’ll confirm the artwork, file formats,
                revisions, timing and price with you before payment.
              </p>
              <div className={styles.nextActions}>
                <Link
                  className="btn btn-burg"
                  href={briefHref(reference.path)}
                >
                  Send a print brief
                </Link>
                <Link className="btn btn-outline" href="/services/custom-textile-patterns">
                  Explore textile print design
                </Link>
              </div>
            </div>
            <nav className={styles.resourceLinks} aria-label="Related textile resources">
              <Link href="/blog/seamless-repeat-pattern">
                <span>Guide</span>
                <strong>How seamless repeat patterns work</strong>
                <b aria-hidden="true">→</b>
              </Link>
              <Link href="/blog/prepare-textile-print-for-production">
                <span>Production guide</span>
                <strong>Prepare textile artwork for fabric production</strong>
                <b aria-hidden="true">→</b>
              </Link>
              <Link href="/how-it-works">
                <span>Process</span>
                <strong>How we work from brief to handover</strong>
                <b aria-hidden="true">→</b>
              </Link>
              <Link href="/portfolio">
                <span>Portfolio</span>
                <strong>See more projects</strong>
                <b aria-hidden="true">→</b>
              </Link>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
