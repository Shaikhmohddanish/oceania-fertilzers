"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog, focusOpener } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { useScripted } from "@/components/ui/hooks";
import type { FilterOption } from "@/lib/content";
import { filterResults, type ResultFilter } from "@/lib/filter-results";
import { GalleryDialog } from "./GalleryDialog";
import { GalleryFilters } from "./GalleryFilters";

/** A result as the gallery needs it: its filter keys, and its card and dialog already rendered on the server. */
export type GalleryItem = {
  id: string;
  crop: string;
  products: string[];
  title: string;
  media: ReactNode;
  body: ReactNode;
  detail: ReactNode;
};

const URL_CHANGE = "oceania:gallery-url";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_CHANGE, onChange);
  };
}

/**
 * The filter lives in the address (?crop=&product=), so a filtered gallery
 * can be shared and survives a reload. The server sees no query, so the
 * page is prerendered with every card and the filter applies once the
 * browser runs it. Changes replace the address without scrolling.
 */
function useAddressFilter(): [ResultFilter, (next: ResultFilter) => void] {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const filter = { crop: params.get("crop") || undefined, product: params.get("product") || undefined };
  const setFilter = (next: ResultFilter) => {
    const query = new URLSearchParams();
    if (next.crop) query.set("crop", next.crop);
    if (next.product) query.set("product", next.product);
    const qs = query.toString();
    window.history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
    window.dispatchEvent(new Event(URL_CHANGE));
  };
  return [filter, setFilter];
}

/** The gallery: filters beside the grid (in a sheet on phones), each card opening its result in a dialog. */
export function GalleryGrid({ items, crops, products }: { items: GalleryItem[]; crops: FilterOption[]; products: FilterOption[] }) {
  const scripted = useScripted();
  const [filter, setFilter] = useAddressFilter();
  const [openId, setOpenId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const shown = filterResults(items, filter);
  const open = items.find((item) => item.id === openId);
  const active = Number(Boolean(filter.crop)) + Number(Boolean(filter.product));
  const count = `${shown.length} ${shown.length === 1 ? "result" : "results"}`;
  const reset = () => setFilter({});
  const filters = <GalleryFilters crops={crops} products={products} value={filter} onChange={setFilter} onReset={reset} />;

  return (
    <div className="gallery">
      <aside className="gallery__filters" aria-label="Filters">
        {filters}
      </aside>
      <div className="gallery__main">
        <div className="gallery__bar">
          <p className="gallery__count" role="status">
            {count}
          </p>
          <button type="button" className="btn btn--sm gallery__filter-button" aria-haspopup="dialog"
            onClick={(event) => {
              focusOpener(event);
              setSheetOpen(true);
            }}
          >
            <Icon name="sliders-horizontal" size={20} />
            {active > 0 ? `Filters (${active})` : "Filters"}
          </button>
        </div>
        {shown.length > 0 ? (
          <ul className="gallery__grid" aria-label="Results">
            {shown.map((item) => (
              <li key={item.id} className="gallery-card">
                {item.media}
                <h3 className="gallery-card__title">
                  {scripted ? (
                    <button
                      type="button"
                      className="gallery-card__open"
                      aria-haspopup="dialog"
                      aria-describedby={`${item.id}-place`}
                      onClick={(event) => {
                        focusOpener(event);
                        setOpenId(item.id);
                      }}
                    >
                      {item.title}
                    </button>
                  ) : (
                    item.title
                  )}
                </h3>
                {item.body}
              </li>
            ))}
          </ul>
        ) : (
          <div className="gallery__none">
            <p>No results match these filters.</p>
            <button type="button" className="btn" onClick={reset}>
              Reset filters
            </button>
          </div>
        )}
      </div>
      <Dialog open={sheetOpen} onClose={() => setSheetOpen(false)} label="Filters" className="dialog--sheet">
        {filters}
        <Button variant="primary" onClick={() => setSheetOpen(false)}>
          Show {count}
        </Button>
      </Dialog>
      <GalleryDialog title={open?.title ?? null} detail={open?.detail} onClose={() => setOpenId(null)} />
    </div>
  );
}
