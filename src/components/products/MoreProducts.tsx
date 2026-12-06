import type { Product } from "@/content/types";
import { ProductCard } from "./ProductCard";

/** The skeleton's "Explore more products": the others in the range, a row that scrolls on phones. */
export function MoreProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section className="section tone-paper" aria-labelledby="more-products-title">
      <div className="container">
        <h2 id="more-products-title" className="t-section section-head">
          Explore more products
        </h2>
        <ul className="more-products">
          {products.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} level={3} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
