"use client";

import { useId } from "react";
import type { FilterOption } from "@/lib/content";
import type { ResultFilter } from "@/lib/filter-results";

type Props = {
  crops: FilterOption[];
  products: FilterOption[];
  value: ResultFilter;
  onChange: (next: ResultFilter) => void;
  onReset: () => void;
};

/** The skeleton's "Filter by crop" and "Filter by product": one choice in each, and a reset. */
export function GalleryFilters({ crops, products, value, onChange, onReset }: Props) {
  const id = useId();
  const groups = [
    { key: "crop", legend: "Filter by crop", all: "All crops", options: crops },
    { key: "product", legend: "Filter by product", all: "All products", options: products },
  ] as const;
  return (
    <div className="gallery-filters">
      {groups.map((group) => (
        <fieldset key={group.key} className="gallery-filters__group">
          <legend className="gallery-filters__legend">{group.legend}</legend>
          {[{ value: undefined, label: group.all }, ...group.options].map((option) => (
            <label key={option.label} className="gallery-filters__option">
              <input
                type="radio"
                name={`${id}-${group.key}`}
                checked={value[group.key] === option.value}
                onChange={() => onChange({ ...value, [group.key]: option.value })}
              />
              {option.label}
            </label>
          ))}
        </fieldset>
      ))}
      <button type="button" className="btn btn--sm" onClick={onReset} disabled={!value.crop && !value.product}>
        Reset filters
      </button>
    </div>
  );
}
