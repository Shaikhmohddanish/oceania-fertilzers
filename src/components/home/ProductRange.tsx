import { TextLink } from "@/components/ui/TextLink";
import type { Product } from "@/content/types";
import { ProductFeatureCard } from "./ProductFeatureCard";

const variantAt = (index: number) => (index === 0 ? "lead" : index === 3 ? "wide" : "standard");

/** Skeleton sections 3 and 4: the range heading and the featured products, one leading. */
export function ProductRange({ products }: { products: Product[] }) {
  return (
    <section className="section tone-paper" aria-labelledby="range-title">
      <div className="container">
        <div className="range__head">
          <h2 id="range-title" className="t-section">
            Solutions for every stage of growth
          </h2>
          <TextLink href="/products">View all products</TextLink>
        </div>
        <ul className="range__grid">
          {products.map((product, index) => (
            <li key={product.slug} className={`range__item range__item--${variantAt(index)}`}>
              <ProductFeatureCard product={product} variant={variantAt(index)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
