import type { Result } from "@/content/types";

export type ResultFilter = { crop?: string; product?: string };

/**
 * The results grown with one crop and with one product; an unset filter
 * keeps everything, and a value no result has keeps nothing. Pure, so the
 * gallery runs the same filter in the browser.
 */
export function filterResults<T extends Pick<Result, "crop" | "products">>(results: T[], filter: ResultFilter): T[] {
  return results.filter(
    (result) => (!filter.crop || result.crop === filter.crop) && (!filter.product || result.products.includes(filter.product)),
  );
}
