import { FoldedList } from "@/components/results/FoldedList";
import { ResultCard } from "@/components/results/ResultCard";
import type { Result } from "@/content/types";

/**
 * The testimonials page's results, three to a row: the first row shows and
 * the rest open on demand. Nothing at all, not even the heading, until there
 * are results.
 */
export function FieldResults({ results }: { results: Result[] }) {
  if (results.length === 0) return null;
  return (
    <section className="section tone-paper" aria-labelledby="results-title">
      <div className="container">
        <div className="section-head">
          <h2 id="results-title" className="t-section">
            Results from the field
          </h2>
          <p className="lead">Before and after, photographed in the farmers&apos; own fields.</p>
        </div>
        <FoldedList
          className="results-grid"
          visible={3}
          moreLabel={`Show all ${results.length} results`}
          lessLabel="Show fewer results"
          items={results.map((result) => ({ key: result.id, node: <ResultCard result={result} variant="full" /> }))}
        />
      </div>
    </section>
  );
}
