import type { Metadata } from "next";
import { PageBand } from "@/components/chrome/PageBand";
import { GalleryCardBody, GalleryCardMedia } from "@/components/results/GalleryCard";
import { GalleryGrid, type GalleryItem } from "@/components/results/GalleryGrid";
import { ResultCard } from "@/components/results/ResultCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { cropName, getGalleryFilters, getResults } from "@/lib/content";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/gallery",
  title: "Gallery",
  description: "Before and after photographs from farms using Oceania inputs, to browse by crop and by product.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Gallery", href: "/gallery" },
];

// Without JavaScript the filters cannot work, so they stay out of sight and every card shows.
const NO_SCRIPT_CSS = ".gallery__filters,.gallery__filter-button{display:none}";

/** The skeleton's gallery: every before and after, filtered by crop and by product. */
export default function GalleryPage() {
  const results = getResults();
  const { crops, products } = getGalleryFilters();
  const items: GalleryItem[] = results.map((result) => ({
    id: result.id,
    crop: result.crop,
    products: result.products,
    title: cropName(result.crop),
    media: <GalleryCardMedia result={result} />,
    body: <GalleryCardBody result={result} />,
    detail: <ResultCard result={result} variant="full" />,
  }));

  return (
    <>
      <PageBand id="gallery-title" title="Oceania Fertilizers gallery" sentence="Visualizing the power of premium agri-inputs across India" crumbs={CRUMBS} />
      <section className="section section--s tone-paper" aria-labelledby="gallery-results-title">
        <div className="container">
          <h2 id="gallery-results-title" className="visually-hidden">
            Results
          </h2>
          {items.length > 0 ? (
            <>
              <noscript>
                <style>{NO_SCRIPT_CSS}</style>
              </noscript>
              <GalleryGrid items={items} crops={crops} products={products} />
            </>
          ) : (
            <div className="gallery-empty">
              <p className="t-title">{"Results from this season's fields will appear here soon."}</p>
              <Button href="/products">See our products</Button>
            </div>
          )}
        </div>
      </section>
      <JsonLd data={breadcrumbLd(CRUMBS)} />
    </>
  );
}
