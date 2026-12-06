"use client";

import Link from "next/link";
import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { Dialog, focusOpener } from "@/components/ui/Dialog";
import { useScripted } from "@/components/ui/hooks";
import type { Interest } from "@/lib/forms/interests";
import { CallbackForm } from "./CallbackForm";
import type { EnquiryFallback } from "./use-enquiry-form";

type CallbackButtonProps = {
  /** The button's text. */
  label: string;
  /** The dialog's heading and accessible name. */
  title: string;
  /** The line under the heading. */
  intro?: string;
  interest?: Interest;
  /** The product's name, sent with an order. */
  product?: string;
  /** Where the control leads before scripts run: the contact page and its full form. */
  fallbackHref: string;
  /** Call and WhatsApp, offered if sending fails; only for confirmed numbers. */
  fallback?: EnquiryFallback;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
};

/**
 * Opens the callback request in a dialog. Until scripts run it is a plain
 * link to the contact page, so it works on every phone.
 */
export function CallbackButton({
  label,
  title,
  intro = "Leave your number and our team will call you back.",
  interest,
  product,
  fallbackHref,
  fallback,
  variant,
  size,
  className,
}: CallbackButtonProps) {
  const scripted = useScripted();
  const [open, setOpen] = useState(false);
  const classes = buttonClass({ variant, size, className });

  if (!scripted) {
    return (
      <Link href={fallbackHref} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        className={classes}
        aria-haspopup="dialog"
        onClick={(event) => {
          focusOpener(event);
          setOpen(true);
        }}
      >
        {label}
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} label={title} className="dialog--callback">
        <h2 className="t-title callback-dialog__title">{title}</h2>
        <p className="callback-dialog__intro">{intro}</p>
        <CallbackForm interest={interest} product={product} fallback={fallback} />
      </Dialog>
    </>
  );
}
