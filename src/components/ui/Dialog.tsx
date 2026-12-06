"use client";

import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type ReactNode, type SyntheticEvent } from "react";
import { cx } from "./cx";
import { Icon } from "./Icon";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog. */
  label: string;
  className?: string;
  children: ReactNode;
};

const FOCUSABLE = "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";

/**
 * Call from the click that opens a dialog. Safari does not focus a button
 * when it is clicked, so without this the dialog would have nothing to hand
 * focus back to when it closes.
 */
export function focusOpener(event: MouseEvent<HTMLElement>) {
  event.currentTarget.focus();
}

/**
 * A native modal dialog. Focus moves inside when it opens and returns to
 * whatever opened it when it closes; Escape and the close button both close.
 * Focus handling is explicit so it behaves the same in every browser.
 */
export function Dialog({ open, onClose, label, className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (dialog) {
      if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
      else dialog.setAttribute("open", "");
      (dialog.querySelector<HTMLElement>(FOCUSABLE) ?? dialog).focus();
    }
    return () => {
      opener?.focus();
    };
  }, [open]);

  if (!open) return null;

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  };
  // Browsers fire "cancel" on Escape; keep closing in React's hands.
  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };

  return (
    <dialog ref={ref} aria-label={label} className={cx("dialog", className)} onKeyDown={onKeyDown} onCancel={onCancel}>
      <button type="button" className="dialog__close" onClick={onClose} aria-label="Close">
        <Icon name="x" size={24} />
      </button>
      {children}
    </dialog>
  );
}
