import Image from "next/image";
import type { Result } from "@/content/types";
import { placeName, productNames } from "@/lib/content";

const SIZES = "(min-width: 72rem) 14vw, (min-width: 48rem) 22vw, 45vw";

/** A gallery card's before and after, side by side and labelled; the comparison to drag opens in the dialog. */
export function GalleryCardMedia({ result }: { result: Result }) {
  return (
    <div className="compare-pair gallery-card__pair">
      {[result.before, result.after].map((photo, index) => (
        <figure key={photo.label} className="compare-pair__figure gallery-card__shot">
          <Image className="compare__image" src={photo.src} alt={photo.alt} fill sizes={SIZES} placeholder="blur" />
          <figcaption className={index === 0 ? "compare__label compare__label--before" : "compare__label compare__label--after"}>{photo.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Under the card's crop name: where it grew, what was used, what changed. */
export function GalleryCardBody({ result }: { result: Result }) {
  return (
    <>
      <p id={`${result.id}-place`} className="gallery-card__place">
        {placeName(result.place)}
      </p>
      <p className="gallery-card__using">Using {productNames(result.products)}</p>
      <p className="gallery-card__result">{result.caption}</p>
    </>
  );
}
