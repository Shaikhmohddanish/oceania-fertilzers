import { notFound } from "next/navigation";
import { categoryName, getProduct, getProducts } from "@/lib/content";
import { OG_SIZE, picture, shareImage } from "@/lib/og";

export const alt = "An Oceania Fertilizers product";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

/** A product's share image: its name, category and summary beside the pack. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return shareImage({
    label: categoryName(product.category),
    title: product.name,
    sentence: product.summary,
    image: await picture("products", `${product.slug}.jpg`, "contain"),
  });
}
