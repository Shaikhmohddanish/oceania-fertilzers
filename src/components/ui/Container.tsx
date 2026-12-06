import type { ReactNode } from "react";
import { cx } from "./cx";

/** The page's one container: centred, capped at --container, with --gutter inline padding. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("container", className)}>{children}</div>;
}
