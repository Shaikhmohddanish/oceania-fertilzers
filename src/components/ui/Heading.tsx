import type { ReactNode } from "react";
import { cx } from "./cx";

type HeadingProps = {
  /** The document outline level, independent of how big it looks. */
  level: 1 | 2 | 3;
  size?: "display" | "display-s" | "section" | "title";
  id?: string;
  className?: string;
  children: ReactNode;
};

const DEFAULT_SIZE = { 1: "display", 2: "section", 3: "title" } as const;

/** A head in one weight, one style and one colour (Hallmark 38i, 38iii). */
export function Heading({ level, size, id, className, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className={cx(`t-${size ?? DEFAULT_SIZE[level]}`, className)}>
      {children}
    </Tag>
  );
}
