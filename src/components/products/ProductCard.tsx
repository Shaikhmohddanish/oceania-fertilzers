import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/types";
import { categoryAccent, categoryName } from "@/lib/content";

/** A product in a grid: packshot on its own cream, name (the card's one link), category and one line. */
export function ProductCard({ product, level = 3 }: { product: Product; level?: 2 | 3 }) {
  const [image] = product.images;
  const Name = level === 2 ? "h2" : "h3";
  return (
    <article className="catalog-card">
      <div className="catalog-card__media">
        {image && <Image src={image.src} alt={image.alt} sizes="(min-width: 60rem) 40vw, 90vw" placeholder="blur" className="catalog-card__image" />}
      </div>
      <div className="catalog-card__body">
        <Name className="catalog-card__name">
          <Link href={`/products/${product.slug}`} className="catalog-card__link">
            {product.name}
          </Link>
        </Name>
        <p className="t-label category-tag" data-accent={categoryAccent(product.category)}>
          {categoryName(product.category)}
        </p>
        <p className="catalog-card__summary">{product.summary}</p>
      </div>
    </article>
  );
}
