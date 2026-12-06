import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "./cx";

const EXTERNAL = /^(https?:|mailto:|tel:)/;

/** An underlined text link; the underline turns leaf green on hover. No glued arrows (gate 63). */
export function TextLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const classes = cx("link", className);
  return EXTERNAL.test(href) ? (
    <a href={href} className={classes} rel={href.startsWith("http") ? "noopener" : undefined}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
