import type { Metadata } from "next";
import Link from "next/link";
import { PageBand } from "@/components/chrome/PageBand";
import { PostList } from "@/components/blog/PostCard";
import { VideoSlider } from "@/components/home/VideoSlider";
import { JsonLd } from "@/components/seo/JsonLd";
import { CATEGORIES, categoriesInUse, getPosts } from "@/lib/blog";
import { getStories } from "@/lib/content";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/blog",
  title: "Learn farming together",
  description: "Practical guides from Oceania Fertilizers on soil health, water management, choosing inputs, crop rotation and sustainable farming.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Learn", href: "/blog" },
];

/**
 * "Learn farming together" (the client's line): farmer videos about farming,
 * once there are real ones, then every guide, newest first (the latest set
 * large, the rest as an index). Category links appear once there is more
 * than one category.
 */
export default function BlogPage() {
  const posts = getPosts();
  const categories = categoriesInUse();
  const stories = getStories();
  const sentence = stories.length > 0 ? "Guides and farmer videos for healthier soil and stronger crops." : "Practical guides for healthier soil, stronger crops and sustainable farming.";
  return (
    <>
      <PageBand id="blog-title" title="Learn farming together" sentence={sentence} crumbs={CRUMBS} tone="paper-2" />
      {stories.length > 0 && <VideoSlider title="Farmer videos about farming" stories={stories} />}
      <section className="section section--s tone-paper" aria-labelledby="blog-title">
        <div className="container">
          {categories.length > 1 && (
            <nav aria-label="Categories" className="blog-categories">
              {categories.map((category) => (
                <Link key={category} href={`/blog/category/${category}`} className="chip">
                  {CATEGORIES[category]}
                </Link>
              ))}
            </nav>
          )}
          <PostList posts={posts} title="All guides" />
        </div>
      </section>
      <JsonLd data={breadcrumbLd(CRUMBS)} />
    </>
  );
}
