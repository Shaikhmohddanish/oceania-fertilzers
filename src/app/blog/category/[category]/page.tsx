import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBand } from "@/components/chrome/PageBand";
import { PostList } from "@/components/blog/PostCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { CATEGORIES, categoriesInUse, getPosts, isCategory, type Category } from "@/lib/blog";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const SENTENCES: Record<Category, string> = {
  articles: "News and thinking from Oceania Fertilizers.",
  practices: "Everyday practices for healthier soil, careful water use and steadier yields.",
  innovations: "New ideas and methods in crop nutrition.",
  "crop-guides": "Crop by crop, from sowing to harvest.",
};

// Only categories with posts have a page; the proxy answers others with a 404.
export function generateStaticParams() {
  return categoriesInUse().map((category) => ({ category }));
}

function categoryFrom(value: string): Category {
  if (!isCategory(value) || !categoriesInUse().includes(value)) notFound();
  return value;
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[category]">): Promise<Metadata> {
  const category = categoryFrom((await params).category);
  return buildMetadata({
    path: `/blog/category/${category}`,
    title: `${CATEGORIES[category]} guides`,
    description: `${SENTENCES[category]} Guides from Oceania Fertilizers.`,
  });
}

export default async function BlogCategoryPage({ params }: PageProps<"/blog/category/[category]">) {
  const category = categoryFrom((await params).category);
  const posts = getPosts({ category });
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Learn", href: "/blog" },
    { name: CATEGORIES[category], href: `/blog/category/${category}` },
  ];
  return (
    <>
      <PageBand id="category-title" title={CATEGORIES[category]} sentence={SENTENCES[category]} crumbs={crumbs} tone="paper-2" />
      <section className="section section--s tone-paper" aria-labelledby="category-title">
        <div className="container">
          <PostList posts={posts} title={`${CATEGORIES[category]} guides`} />
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
