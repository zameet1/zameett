import Link from "next/link";
import { notFound } from "next/navigation";
import CoverImage from "@/components/CoverImage";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import AbayaArticleEnhancements from "@/components/AbayaArticleEnhancements";
import AbayaClusterLinks from "@/components/AbayaClusterLinks";
import { ABAYA_CLUSTER_PATHS } from "@/data/abayaCluster";
import { absoluteUrl, canonicalUrl, createBreadcrumbSchema, ORGANIZATION_ID } from "@/lib/seo";
import { ARTICLES } from "../articles";
import { POSTS, getPost } from "../posts";
import { getBlogTopicHubByCategory, postCategory } from "../category";
import { getBlogEvidence } from "../evidence";
import styles from "./article.module.css";

const BLOG_META_TITLES = {
  "abaya-manufacturer-moq": "Abaya MOQ: What New Brands Should Know",
  "prepare-textile-print-for-production": "Textile Print Artwork for Fabric Production",
  "private-label-abaya-manufacturing": "Private-Label Abaya Manufacturing Guide",
  "production-management-fashion-brand": "Fashion Production Management Guide",
  "seamless-repeat-pattern": "Seamless Repeat Patterns in Textile Design",
  "types-of-garment-samples": "Types of Garment Samples: Proto, Fit & PP",
  "what-is-a-tech-pack": "What Is a Tech Pack? Clothing Brand Guide",
};

const BLOG_META_DESCRIPTIONS = {
  "modest-fashion-manufacturer-pakistan": "Use this checklist to compare modest-fashion manufacturers by product fit, samples, materials, MOQ, quality controls, responsibilities and terms.",
  "placement-print-vs-all-over-print": "A placement print sits in a garment area; an all-over print repeats across fabric. Compare coverage, seams, sizing, sampling and supplier questions.",
};

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const canonical = canonicalUrl("/blog/" + post.slug);
  const socialImage = absoluteUrl(`/blog/${post.slug}/opengraph-image`);
  const metadataTitle = BLOG_META_TITLES[post.slug] || post.title;
  const metadataDescription = BLOG_META_DESCRIPTIONS[post.slug] || post.description;
  const socialTitle = metadataTitle + " | Zameett";
  return {
    title: metadataTitle,
    description: metadataDescription,
    alternates: { canonical },
    authors: [{ name: "Zameett Editorial Team", url: "/about/founders" }],
    openGraph: {
      title: socialTitle, description: metadataDescription, url: canonical, type: "article",
      publishedTime: post.date, modifiedTime: post.updatedDate || post.date,
      authors: ["Zameett Editorial Team"],
      images: [{ url: socialImage, width: 1200, height: 630, alt: `${post.title} — Zameett journal guide` }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description: metadataDescription, images: [{ url: socialImage, alt: `${post.title} — Zameett journal guide` }] },
  };
}

function sectionId(heading) { return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }
function formatDate(value) { return new Date(value + "T12:00:00Z").toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }); }
function contactHrefWithSource(href, pagePath, serviceHref) {
  if (!ABAYA_CLUSTER_PATHS.has(pagePath) || !href.startsWith("/contact")) return href;
  const url = new URL(href, "https://zameett.com");
  const serviceSlug = serviceHref?.match(/^\/(?:services|solutions)\/([^/?#]+)/)?.[1];
  if (serviceSlug && !url.searchParams.has("service")) url.searchParams.set("service", serviceSlug);
  url.searchParams.set("source_page", pagePath);
  return `${url.pathname}${url.search}${url.hash}`;
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  const article = ARTICLES[slug];
  if (!post || !article) notFound();

  const category = postCategory(post);
  const topicHub = getBlogTopicHubByCategory(category);
  if (!topicHub) notFound();
  const pagePath = "/blog/" + post.slug;
  const pageUrl = canonicalUrl(pagePath);
  const relatedSlugs = post.related || [];
  const explicitRelated = relatedSlugs.map(getPost).filter(Boolean);
  const clusterRelated = POSTS.filter((item) => item.slug !== post.slug && postCategory(item) === category && !relatedSlugs.includes(item.slug));
  const related = [...explicitRelated, ...clusterRelated].slice(0, 3);
  const updatedDate = post.updatedDate || post.date;
  const evidence = getBlogEvidence(post, category);
  const socialImage = absoluteUrl(`/blog/${post.slug}/opengraph-image`);

  const articleSchema = {
    "@context": "https://schema.org", "@type": "BlogPosting", "@id": pageUrl + "#article",
    headline: post.title, description: post.description, image: socialImage,
    datePublished: post.date, dateModified: updatedDate, mainEntityOfPage: pageUrl, inLanguage: "en-GB",
    articleSection: category, keywords: [post.primaryKeyword, ...(post.keywords || [])].filter(Boolean).join(", "),
    author: { "@type": "Organization", name: "Zameett Editorial Team", url: canonicalUrl("/about/founders") },
    publisher: { "@id": ORGANIZATION_ID },
  };
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: topicHub.cardLabel, path: "/blog/topics/" + topicHub.slug },
    { name: post.title, path: "/blog/" + post.slug },
  ]);
  const faqSchema = article.faq?.length ? {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: article.faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  } : null;
  const howToSchema = post.schemaType === "HowTo" ? {
    "@context": "https://schema.org", "@type": "HowTo", "@id": pageUrl + "#how-to",
    name: post.title, description: post.description, url: pageUrl, image: socialImage,
    inLanguage: "en-GB", datePublished: post.date, dateModified: updatedDate,
    mainEntityOfPage: pageUrl,
    author: { "@type": "Organization", name: "Zameett Editorial Team", url: canonicalUrl("/about/founders") },
    publisher: { "@id": ORGANIZATION_ID },
    step: article.sections.map((section, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: section.heading.replace(/^\d+\.\s*/, ""),
      text: [...section.paragraphs, ...(section.bullets || [])].join(" "),
      url: pageUrl + "#" + sectionId(section.heading),
    })),
  } : null;
  const resourcePromo = post.resourcePromo || {
    title: "Project checklist",
    description: "Prepare the information needed for a clearer development or production quote.",
    href: "/resources/fashion-development-brief-checklist",
    label: "Open free checklist",
  };
  const quoteCta = post.quoteCta || {
    title: "Develop your next product with a clear scope.",
    description: "Share your category, style count, available files, quantity and target date. Zameett will recommend the most suitable design, technical-development, sampling or reviewed production route.",
    href: "/contact#get-in-touch",
    label: "Get a Quote",
  };
  const quoteHref = contactHrefWithSource(quoteCta.href, pagePath, post.serviceHref);

  return <>
    <JsonLd data={articleSchema} />
    <JsonLd data={breadcrumbSchema} />
    {faqSchema && <JsonLd data={faqSchema} />}
    {howToSchema && <JsonLd data={howToSchema} />}
    <main className="journal-article" id="article">
      <header className="intent-hero article-editorial-hero">
        <div className="inner intent-hero-grid">
          <div className="intent-hero-copy">
            <p className="crumb"><Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/blog">Blog</Link> &nbsp;/&nbsp; <Link href={"/blog/topics/" + topicHub.slug}>{topicHub.cardLabel}</Link> &nbsp;/&nbsp; {post.title}</p>
            <p className="s-tag">Zameett Journal &middot; {category}</p>
            <h1>{post.title}</h1>
            <p className="intent-lead">{post.description}</p>
            <div className="intent-trust" aria-label="Article details">
              <span>By <Link href="/about/founders">Zameett Editorial Team</Link></span>
              <span>Published {formatDate(post.date)}</span>
              {updatedDate !== post.date && <span>Updated {formatDate(updatedDate)}</span>}
              <span>{post.readTime}</span>
            </div>
          </div>
          <div className="intent-hero-image">
            <CoverImage src={post.image} alt={post.imageAlt || post.title} priority sizes="(max-width: 960px) 100vw, 38vw" />
          </div>
        </div>
      </header>

      <div className="article-shell">
        <article className="article-body">
          <p className="article-intro reveal">{article.intro}</p>
          <AbayaArticleEnhancements phase="answer" slug={post.slug} />
          <div className="article-contents reveal" role="navigation" aria-label="Table of contents">
            <details>
              <summary>Table of contents</summary>
              <ol>{article.sections.map((section) => <li key={section.heading}><a href={"#" + sectionId(section.heading)}>{section.heading.replace(/^\d+\.\s*/, "")}</a></li>)}</ol>
            </details>
          </div>
          <aside className="article-takeaway reveal"><span>Key takeaway</span><p>{article.keyTakeaway}</p></aside>

          <AbayaArticleEnhancements phase="detail" slug={post.slug} />

          {article.comparison && <section className="article-comparison reveal" aria-labelledby="article-comparison-title">
            <div className="article-comparison-heading"><p className="s-tag">Decision comparison</p><h2 id="article-comparison-title">{article.comparison.title}</h2><p>{article.comparison.description}</p></div>
            <div className="article-comparison-scroll" tabIndex="0" role="region" aria-label={article.comparison.title}>
              <table>
                <thead><tr>{article.comparison.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
                <tbody>{article.comparison.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </section>}

          {article.sections.map((section, index) => <section key={section.heading} id={sectionId(section.heading)} className="reveal">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
            {index === 1 && evidence.figure && <figure className={styles.evidenceFigure}>
              {evidence.figure.href ? <Link href={evidence.figure.href} className={styles.evidenceMedia} aria-label={`${evidence.figure.alt}. Open the related portfolio feature.`}><CoverImage src={evidence.figure.src} alt={evidence.figure.alt} sizes="(max-width: 760px) 100vw, 720px" /></Link> : <div className={styles.evidenceMedia}><CoverImage src={evidence.figure.src} alt={evidence.figure.alt} sizes="(max-width: 760px) 100vw, 720px" /></div>}
              <figcaption>{evidence.figure.caption}</figcaption>
            </figure>}
            {index === 2 && post.serviceHref && <aside className="article-context-cta"><strong>{post.serviceLabel}</strong><p>See the relevant Zameett service scope, current positioning and next steps.</p><Link href={post.serviceHref}>Explore the service <span aria-hidden="true">&rarr;</span></Link></aside>}
          </section>)}

          <aside className="article-resources reveal" aria-label="Relevant service and evidence">
            <p className="s-tag">Service &amp; Evidence</p><h2>Apply the guide to a real project</h2>
            <ul>
              <li><Link href={post.serviceHref || topicHub.serviceHref}>{post.serviceLabel || topicHub.serviceLabel} <span aria-hidden="true">&rarr;</span></Link></li>
              {evidence.practice
                ? <li><Link href={evidence.practice.href}>{evidence.practice.label} <span aria-hidden="true">&rarr;</span></Link></li>
                : <li><Link href="/portfolio">Review selected Zameett work and evidence boundaries <span aria-hidden="true">&rarr;</span></Link></li>}
              {evidence.extraContextLink && <li><Link href={evidence.extraContextLink.href}>{evidence.extraContextLink.label} <span aria-hidden="true">&rarr;</span></Link></li>}
            </ul>
          </aside>

          {evidence.sources.length > 0 && <aside className={`${styles.sourcePanel} reveal`} aria-label="Authoritative references">
            <p className="s-tag">Authoritative References</p>
            <h2>Check current standards and market rules</h2>
            <p>These external sources support the measurement, labelling or artwork topics noted in this guide. Requirements can vary by product and destination.</p>
            <ul>{evidence.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer"><strong>{source.label}</strong><span>{source.note}</span></a></li>)}</ul>
          </aside>}

          {article.resourceLinks?.length > 0 && <aside className="article-resources reveal" aria-label="Related project resources">
            <p className="s-tag">Useful Next Steps</p><h2>Continue with the right resource</h2>
            <ul>{article.resourceLinks.map(([label, href]) => <li key={href}><Link href={href}>{label} <span aria-hidden="true">&rarr;</span></Link></li>)}</ul>
          </aside>}

          <section className="article-author reveal">
            <div className="article-author-mark" aria-hidden="true">Z</div>
            <div><span>About the author</span><h2><Link href="/about/founders">Zameett Editorial Team</Link></h2><p>Practical guidance based on documented fashion-design, technical-development, sampling and reviewed production workflows. <Link href="/about/founders">Meet the co-founders responsible for Zameett&apos;s strategy and fashion direction.</Link> Project specifications and supplier requirements must be confirmed individually.</p></div>
          </section>

          {article.faq?.length > 0 && <section className="article-faq reveal">
            <p className="s-tag">Frequently Asked Questions</p><h2>Questions about this topic</h2>
            {article.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>}

          <div className="article-end-cta reveal">
            <p className="s-tag">Apply This to Your Collection</p>
            <h2>{quoteCta.title}</h2>
            <p>{quoteCta.description}</p>
            <div>
              <Link href={quoteHref} className="btn btn-gold">{quoteCta.label} <span aria-hidden="true">&rarr;</span></Link>
              <Link href="/portfolio#portfolio-gallery" className="btn btn-outline-ivory">View Portfolio</Link>
            </div>
          </div>

          <section className="article-related">
            <p className="s-tag">Related Reading</p><h2>Continue your research</h2>
            <div>{related.map((item) => <Link key={item.slug} href={"/blog/" + item.slug}><span>{postCategory(item)}</span><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div>
          </section>
        </article>

        <aside className="article-sidebar reveal">
          <div><span>In this guide</span><ol>{article.sections.map((section) => <li key={section.heading}><a href={"#" + sectionId(section.heading)}>{section.heading.replace(/^\d+\.\s*/, "")}</a></li>)}</ol></div>
          <div className="article-sidebar-card"><span>{topicHub.cardLabel}</span><p>{topicHub.cardDescription}</p><Link href={"/blog/topics/" + topicHub.slug}>View all topic guides &rarr;</Link></div>
          <div className="article-sidebar-card"><span>{resourcePromo.title}</span><p>{resourcePromo.description}</p><Link href={resourcePromo.href}>{resourcePromo.label} &rarr;</Link></div>
          <div className="article-sidebar-card"><span>Relevant service</span><p>{post.serviceLabel || "Compare Zameett service paths."}</p><Link href={post.serviceHref || "/services"}>View service &rarr;</Link></div>
        </aside>
      </div>
      {ABAYA_CLUSTER_PATHS.has(pagePath) && <AbayaClusterLinks currentPath={pagePath} />}
    </main>
    <Footer />
  </>;
}
