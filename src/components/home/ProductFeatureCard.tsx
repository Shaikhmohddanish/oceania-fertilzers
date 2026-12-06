import Image from "next/image";
import Link from "next/link";
import { cx } from "@/components/ui/cx";
import type { Product } from "@/content/types";
import { categoryName } from "@/lib/content";

type Variant = "lead" | "standard" | "wide";

const SIZES: Record<Variant, string> = {
  lead: "(min-width: 60rem) 40vw, 80vw",
  standard: "(min-width: 60rem) 20vw, 30vw",
  wide: "(min-width: 60rem) 20vw, 30vw",
};

/**
 * One featured product: the packshot on a tinted panel, never shown above its
 * own size, then the name (the card's one link, stretched over the card), the
 * category and one line. The lead card adds packaging and dosage when known.
 */
export function ProductFeatureCard({ product, variant }: { product: Product; variant: Variant }) {
  const [image] = product.images;
  const specs = [
    { label: "Packaging", value: product.packaging },
    { label: "Dosage", value: product.dosage },
  ].filter((spec): spec is { label: string; value: string } => Boolean(spec.value));

  return (
    <article className={cx("product-card", `product-card--${variant}`)}>
      <div className="product-card__media">
        {image && <Image src={image.src} alt={image.alt} sizes={SIZES[variant]} placeholder="blur" className="product-card__image" />}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">
          <Link href={`/products/${product.slug}`} className="product-card__link">
            {product.name}
          </Link>
        </h3>
        <p className="t-label">{categoryName(product.category)}</p>
        <p className="product-card__summary">{product.summary}</p>
        {variant === "lead" && specs.length > 0 && (
          <dl className="product-card__specs">
            {specs.map((spec) => (
              <div key={spec.label}>
                <dt className="t-label">{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
