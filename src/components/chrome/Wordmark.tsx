import Link from "next/link";
import { cx } from "@/components/ui/cx";

/**
 * Typographic wordmark in the brand's stacked OCEANIA / FERTILIZERS form,
 * until the client's SVG arrives. The visible words are the link's name
 * (WCAG 2.5.3), with "home" added for screen readers.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cx("wordmark", className)}>
      <span className="wordmark__name">Oceania</span> <span className="wordmark__tag">Fertilizers</span>
      <span className="visually-hidden">, home</span>
    </Link>
  );
}
