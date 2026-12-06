import type { ReactNode } from "react";
import { Disclosure } from "@/components/ui/Disclosure";
import type { Result } from "@/content/types";
import { cropName, formatDate, placeName, productNames } from "@/lib/content";

/**
 * The skeleton's "Farmer details", folded under the result: who grew it,
 * where, on how much land, with what, and what they saw. Never a phone
 * number, and no row for anything the result does not record.
 */
export function FarmerDetails({ result }: { result: Result }) {
  const area = result.acres === undefined ? "" : `, ${result.acres} ${result.acres === 1 ? "acre" : "acres"}`;
  const rows: [string, ReactNode][] = [
    ["Name", result.farmerName],
    ["Place", placeName(result.place, "full")],
    ["Crop and area", `${cropName(result.crop)}${area}`],
    ["Products", productNames(result.products)],
    ["Sowing date", result.sowingDate && <time dateTime={result.sowingDate}>{formatDate(result.sowingDate)}</time>],
    ["Remarks", result.remarks],
  ];
  return (
    <Disclosure summary="Farmer details" className="farmer-details">
      <dl className="farmer-details__list">
        {rows
          .filter(([, value]) => value)
          .map(([term, value]) => (
            <div key={term} className="farmer-details__row">
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
    </Disclosure>
  );
}
