import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { RelatedProducts } from "@/components/blog/RelatedProducts";
import { Toc } from "@/components/blog/Toc";
import { Breadcrumbs } from "@/components/chrome/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { covers } from "@/content/blog-covers";
import { CATEGORIES, getPost, getPosts } from "@/lib/blog";
import { formatDate } from "@/lib/content";
import { blogPostingLd, breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((candidate) => candidate.slug === slug);
  if (!post) return {};
  return buildMetadata({ path: `/blog/${slug}`, title: post.title, description: post.description, type: "article", image: `/blog/${slug}/opengraph-image` });
}

/** A guide: title, one line, date and reading time, the cover, the contents beside the text, then related products and more guides. */
export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { meta, content, headings } = post;
  const cover = covers[meta.cover];
  const more = getPosts({ category: meta.category })
    .filter((other) => other.slug !== slug)
    .slice(0, 3);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Learn", href: "/blog" },
    { name: meta.title, href: `/blog/${slug}` },
  ];

  return (
    <>
      <article className="post" aria-labelledby="post-title">
        <header className="post__head">
          <div className="container">
            <Breadcrumbs items={crumbs} />
            <h1 id="post-title" className="t-display-s post__title">
              {meta.title}
            </h1>
            <p className="lead post__lead">{meta.description}</p>
            <p className="post__meta">
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
              <span>{meta.readingMinutes} min read</span>
              <Link href={`/blog/category/${meta.category}`} className="link">
                {CATEGORIES[meta.category]}
              </Link>
            </p>
            <div className="post__cover" data-slot data-alt={meta.coverAlt}>
              <Image src={cover} alt={meta.coverAlt} fill sizes="(min-width: 80rem) 75rem, 100vw" placeholder="blur" quality={60} loading="eager" fetchPriority="high" />
            </div>
          </div>
        </header>
        <div className="container post__layout">
          <aside className="post__aside">
            <Toc headings={headings} />
          </aside>
          <div className="prose">{content}</div>
        </div>
      </article>
      <RelatedProducts slugs={meta.relatedProducts} />
      {more.length > 0 && (
        <section className="section tone-paper" aria-labelledby="more-guides-title">
          <div className="container">
            <h2 id="more-guides-title" className="t-section section-head">
              More guides
            </h2>
            <ul className="post-list post-list--three">
              {more.map((other) => (
                <li key={other.slug}>
                  <PostCard post={other} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <JsonLd data={blogPostingLd(meta, cover.src)} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
