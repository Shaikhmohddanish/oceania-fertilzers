import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cx } from "./cx";
import { Icon } from "./Icon";

type Common = {
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
};

type LinkButton = Common & { href: string };

type ActionButton = Common & {
  href?: undefined;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Disables the button and shows a spinner while a request runs. */
  loading?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const EXTERNAL = /^(https?:|mailto:|tel:)/;

/** The button look for controls that are not a plain Button (a link that becomes a dialog opener). */
export function buttonClass({ variant = "secondary", size = "md", className }: Pick<Common, "variant" | "size" | "className">) {
  return cx("btn", variant === "primary" && "btn--primary", size === "sm" && "btn--sm", className);
}

export function Button(props: LinkButton | ActionButton) {
  const { children } = props;
  const classes = buttonClass(props);

  if (props.href !== undefined) {
    return EXTERNAL.test(props.href) ? (
      <a href={props.href} className={classes} rel={props.href.startsWith("http") ? "noopener" : undefined}>
        {children}
      </a>
    ) : (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", disabled, loading, onClick } = props;
  return (
    <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} onClick={onClick}>
      {loading && <Icon name="loader" size={20} className="btn__spinner" />}
      {children}
    </button>
  );
}
