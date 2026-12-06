import type { ReactNode } from "react";
import { cx } from "./cx";
import { Icon } from "./Icon";

type DisclosureProps = {
  summary: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  children: ReactNode;
};

/** Native details/summary: works without JavaScript and with the keyboard. */
export function Disclosure({ summary, defaultOpen, className, children }: DisclosureProps) {
  return (
    <details className={cx("disclosure", className)} open={defaultOpen}>
      <summary className="disclosure__summary">
        {summary}
        <Icon name="chevron-down" size={20} className="disclosure__icon" />
      </summary>
      <div className="disclosure__body">{children}</div>
    </details>
  );
}
