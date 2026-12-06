import Image from "next/image";
import { Breadcrumbs, type Crumb } from "@/components/chrome/Breadcrumbs";
import type { Product } from "@/content/types";

/**
 * The skeleton's collection banner ("one single banner related to Oceania
 * products, fit to screen, on top"): the heading over the range itself,
 * every packshot standing on one shelf. The cards below carry the names, so
 * the line-up is decoration: presentational, with empty alt text.
 */
export function ProductsBanner({ title, sentence, crumbs, products }: { title: string; sentence: string; crumbs: Crumb[]; products: Product[] }) {
  return (
    <section className={products.length <= 3 ? "products-banner products-banner--few tone-paper-2" : "products-banner tone-paper-2"} aria-labelledby="products-title">
      <div className="container products-banner__inner">
        <Breadcrumbs items={crumbs} />
        <h1 id="products-title" className="t-display products-banner__title">
          {title}
        </h1>
        <p className="lead">{sentence}</p>
        <ul className="products-banner__lineup" role="presentation">
          {products.map((product) =>
            product.images[0] ? (
              <li key={product.slug} role="presentation">
                <Image src={product.images[0].src} alt="" sizes="160px" className="products-banner__pack" />
              </li>
            ) : null,
          )}
        </ul>
      </div>
    </section>
  );
}
