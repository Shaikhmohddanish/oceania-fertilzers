import type { ReactNode } from "react";
import { Container } from "./Container";
import { cx } from "./cx";

export type SectionTone = "paper" | "paper-2" | "moss" | "wheat" | "ink";

type SectionProps = {
  tone?: SectionTone;
  /** Block padding: the three section-gap steps, mixed down the page. */
  spacing?: "s" | "m" | "l";
  id?: string;
  labelledBy?: string;
  label?: string;
  className?: string;
  children: ReactNode;
};

/** A page section: the outer element owns background and block padding, the container owns width. */
export function Section({ tone = "paper", spacing = "m", id, labelledBy, label, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className={cx("section", spacing === "s" && "section--s", spacing === "l" && "section--l", `tone-${tone}`, className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
