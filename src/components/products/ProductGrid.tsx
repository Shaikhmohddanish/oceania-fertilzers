import type { Product } from "@/content/types";
import { ProductCard } from "./ProductCard";

/** The skeleton's collection grid: two products to a row on wide screens, one on phones. */
export function ProductGrid({ products, title = "All products" }: { products: Product[]; title?: string }) {
  return (
    <>
      <h2 className="visually-hidden">{title}</h2>
      <ul aria-label="Products" className={products.length === 1 ? "catalog-grid catalog-grid--single" : "catalog-grid"}>
        {products.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} level={3} />
          </li>
        ))}
      </ul>
    </>
  );
}
