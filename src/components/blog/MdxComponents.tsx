import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** A heading's id: "Know your crop's critical stages" becomes "know-your-crop-s-critical-stages". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

/** How a post's Markdown renders: section headings carry the ids the table of contents links to; links use the site's style. */
export const mdxComponents = {
  h2: ({ children }: ComponentPropsWithoutRef<"h2">) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  a: ({ href = "", children }: ComponentPropsWithoutRef<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} className="link">
        {children}
      </Link>
    ) : (
      <a href={href} className="link" rel="noopener">
        {children}
      </a>
    ),
};
