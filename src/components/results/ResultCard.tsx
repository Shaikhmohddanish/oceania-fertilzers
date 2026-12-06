import Link from "next/link";
import { Fragment } from "react";
import { BeforeAfter } from "@/components/media/BeforeAfter";
import { Icon } from "@/components/ui/Icon";
import type { Result } from "@/content/types";
import { cropName, getProduct, placeName } from "@/lib/content";
import { FarmerDetails } from "./FarmerDetails";

type Variant = "full" | "compact";

/**
 * A field result. Compact, on a product page: the comparison, the crop,
 * where it grew and what changed. Full, on the testimonials page and the
 * gallery: the crop and the products used first, where and when, the
 * comparison, what changed, then the farmer's details.
 */
export function ResultCard({ result, variant = "compact" }: { result: Result; variant?: Variant }) {
  const compare = <BeforeAfter before={result.before} after={result.after} sizes="(min-width: 72rem) 30vw, (min-width: 48rem) 45vw, 90vw" />;

  if (variant === "compact") {
    return (
      <article className="result-card">
        {compare}
        <div className="result-card__body">
          <h3 className="result-card__crop">{cropName(result.crop)}</h3>
          <p className="result-card__place">{placeName(result.place)}</p>
          <p className="result-card__caption">{result.caption}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="result-card result-card--full">
      <div className="result-card__head">
        <h3 className="result-card__crop">{cropName(result.crop)}</h3>
        <p className="result-card__products">
          {result.products.map((slug, index) => (
            <Fragment key={slug}>
              {index > 0 && (index === result.products.length - 1 ? " and " : ", ")}
              <Link href={`/products/${slug}`} className="link">
                {getProduct(slug)?.name ?? slug}
              </Link>
            </Fragment>
          ))}
        </p>
      </div>
      <ul className="result-card__meta">
        <li>
          <Icon name="map-pin" size={16} />
          {placeName(result.place)}
        </li>
        <li>
          <Icon name="calendar-days" size={16} />
          {result.season}
        </li>
      </ul>
      {compare}
      <p className="result-card__caption">{result.caption}</p>
      <FarmerDetails result={result} />
    </article>
  );
}
