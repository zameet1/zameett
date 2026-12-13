import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import AbayaClusterLinks from "@/components/AbayaClusterLinks";
import CoverImage from "@/components/CoverImage";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";
import { BLOG_TOPIC_HUBS, getBlogTopicHub, postCategory } from "../../category";
import { POSTS } from "../../posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_TOPIC_HUBS.map(({ slug }) => ({ slug }));
}

function topicPosts(hub) {
  const posts = POSTS
    .filter((post) => postCategory(post) === hub.category)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const featured = posts.find((post) => post.slug === hub.featuredSlug);
  return featured ? [featured, ...posts.filter((post) => post.slug !== featured.slug)] : posts;
}

function formatDate(value) {
  return new Date(value + "T12:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hub = getBlogTopicHub(slug);
  if (!hub) return {};
  const featured = POSTS.find((post) => post.slug === hub.featuredSlug);

  return createPageMetadata({
    title: hub.title,
    description: hub.description,
    path: "/blog/topics/" + hub.slug,
    image: featured ? {
      url: featured.image,
      width: 1600,
      height: 1132,
      alt: featured.imageAlt || featured.title,
    } : undefined,
  });
}

export default async function BlogTopicHubPage({ params }) {
  const { slug } = await params;
  const hub = getBlogTopicHub(slug);
  if (!hub) notFound();

  const posts = topicPosts(hub);
  const otherHubs = BLOG_TOPIC_HUBS.filter((item) => item.slug !== hub.slug);
  const hubPath = "/blog/topics/" + hub.slug;

  return <>
    <BreadcrumbJsonLd items={[
      { name: "Home", path: "/" },
      { name: "Journal", path: "/blog" },
      { name: hub.cardLabel, path: hubPath },
    ]} />

    <header className="page-hero about-hero">
      <div className="inner">
        <p className="crumb"><Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/blog">Journal</Link> &nbsp;/&nbsp; {hub.cardLabel}</p>
        <p className="s-tag">{hub.category}</p>
        <h1>{hub.titleLead}<em>{hub.titleAccent}</em></h1>
        <p>{hub.description}</p>
        <div className="page-hero-proof"><span>{posts.length} practical guides</span><span>Focused topic library</span><span>Free to read</span></div>
      </div>
    </header>

    <main>
      <section className="services blog-index" id="topic-guides">
        <div className="inner">
          <div className="blog-section-heading">
            <div><p className="s-tag">{hub.cardLabel}</p><h2 className="s-title">Explore every guide in <em>this topic.</em></h2></div>
            <p>Start with the first guide for a broad overview, then use the focused articles for individual development and production decisions.</p>
          </div>
          <div className="blog-list-toolbar"><p className="blog-results"><strong>{posts.length}</strong> guide{posts.length === 1 ? "" : "s"} in this topic</p></div>
          <div className="blog-guide-list" aria-label={hub.cardLabel + " guides"}>
            {posts.map((post, index) => <Link key={post.slug} href={"/blog/" + post.slug} className="blog-guide-list-item reveal" style={{ "--reveal-delay": `${Math.min(index, 7) * 45}ms` }}>
              <span className="blog-list-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="blog-list-image"><CoverImage src={post.image} alt={post.imageAlt || post.title} sizes="(max-width: 640px) 30vw, 230px" />{index === 0 && <span className="blog-featured-label">Start here</span>}</div>
              <div className="blog-list-copy"><div className="dp-cat">{postCategory(post)}</div><h3>{post.title}</h3><p>{post.description}</p></div>
              <div className="blog-list-meta"><span>{formatDate(post.date)}</span><span>{post.readTime}</span><b>Read guide <i aria-hidden="true">&rarr;</i></b></div>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="blog-editorial-note">
        <div className="inner">
          <div className="blog-editorial-copy"><p className="s-tag">From Research to Development</p><h2 className="s-title">Need support with <em>your project?</em></h2><p>{hub.serviceDescription}</p></div>
          <div className="blog-editorial-actions"><Link className="btn btn-gold" href={hub.serviceHref}>{hub.serviceLabel}</Link><Link className="btn btn-outline-ivory" href="/contact#get-in-touch">Send Your Brief</Link></div>
        </div>
      </section>

      <section className="blog-cluster-intro" aria-labelledby="other-topics-title">
        <div className="inner">
          <div className="blog-section-heading"><div><p className="s-tag">Continue Exploring</p><h2 className="s-title" id="other-topics-title">Browse other <em>specialist topics.</em></h2></div><p>Move between connected guides without losing the context of your current development stage.</p></div>
          <div className="blog-cluster-grid">
            {otherHubs.map((item, index) => <Link className="reveal" href={"/blog/topics/" + item.slug} key={item.slug}><span>0{index + 1}</span><small>{item.cardLabel}</small><h3>{item.category}</h3><p>{item.cardDescription}</p><b>Explore topic <i aria-hidden="true">&rarr;</i></b></Link>)}
          </div>
        </div>
      </section>
      {hub.slug === "abaya-modest-wear" && <AbayaClusterLinks currentPath={hubPath} />}
    </main>
    <Footer />
  </>;
}
