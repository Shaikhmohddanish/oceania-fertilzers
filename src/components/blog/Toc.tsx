import type { Heading } from "@/lib/blog";

/** "On this page": a post's sections, for posts with three or more. */
export function Toc({ headings }: { headings: Heading[] }) {
  if (headings.length < 3) return null;
  return (
    <nav className="toc" aria-label="On this page">
      <p className="toc__title">On this page</p>
      <ol className="toc__list">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a href={`#${heading.id}`} className="toc__link">
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
