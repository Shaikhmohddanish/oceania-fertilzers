import { notFound } from "next/navigation";
import { COVER_FILES } from "@/content/blog-covers";
import { getPosts } from "@/lib/blog";
import { OG_SIZE, picture, shareImage } from "@/lib/og";

export const alt = "A practice guide from Oceania Fertilizers";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

/** A guide's share image: its title and description beside its cover. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPosts().find((candidate) => candidate.slug === slug);
  if (!post) notFound();
  return shareImage({
    label: "Guide",
    title: post.title,
    sentence: post.description,
    image: await picture("library", COVER_FILES[post.cover], "cover"),
  });
}
