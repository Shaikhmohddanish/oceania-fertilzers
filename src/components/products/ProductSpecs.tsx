import type { Product } from "@/content/types";
import { categoryAccent, categoryName } from "@/lib/content";

const ROWS = [
  ["Packaging", "packaging"],
  ["Dosage", "dosage"],
  ["Method of application", "application"],
] as const;

/** The skeleton's spec rows: the category, then only the specs the product has. */
export function ProductSpecs({ product }: { product: Product }) {
  const rows = ROWS.flatMap(([term, key]) => (product[key] ? [[term, product[key]] as const] : []));
  return (
    <dl className="specs">
      <div className="specs__row">
        <dt className="t-label">Category</dt>
        <dd>
          <span className="category-tag" data-accent={categoryAccent(product.category)}>
            {categoryName(product.category)}
          </span>
        </dd>
      </div>
      {rows.map(([term, value]) => (
        <div key={term} className="specs__row">
          <dt className="t-label">{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
