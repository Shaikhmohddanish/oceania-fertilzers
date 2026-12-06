import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/content/types";
import { getProduct } from "@/lib/content";

/** The products a post relates to, as product cards; nothing when it names none. */
export function RelatedProducts({ slugs }: { slugs: string[] }) {
  const products = slugs.map((slug) => getProduct(slug)).filter((product): product is Product => Boolean(product));
  if (products.length === 0) return null;
  return (
    <section className="section tone-paper-2" aria-labelledby="related-products-title">
      <div className="container">
        <h2 id="related-products-title" className="t-section section-head">
          Related products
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
