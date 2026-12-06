"use client";

import { usePathname } from "next/navigation";
import { useActionState, useEffect, useId, useRef, type FormEvent } from "react";
import { submitEnquiry } from "@/actions/enquiry";
import { useFillTiming } from "@/components/forms/spam-guards";
import { initialFormState } from "@/lib/forms/state";

export const ENQUIRY_MESSAGES = {
  error: "We couldn't send that just now. Please try again in a minute.",
} as const;

/** Direct ways to reach Oceania, offered when sending fails. Present only for verified contacts. */
export type EnquiryFallback = { call?: string; whatsapp?: string };

/**
 * What the enquiry forms share: the server action, one send at a time
 * (a second click before the first returns is ignored), each error tied to
 * its field, and focus on the first field to fix.
 */
export function useEnquiryForm({ timedFrom = "mount" }: { timedFrom?: "mount" | "page" } = {}) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialFormState);
  const timing = useFillTiming(timedFrom);
  const pathname = usePathname();
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const sending = useRef(false);
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  useEffect(() => {
    sending.current = false;
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (sending.current) {
      event.preventDefault();
      return;
    }
    sending.current = true;
    timing(event);
  };

  const control = (name: string) => ({
    id: `${id}-${name}`,
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    className: "input",
  });

  const error = (name: string) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className="field__error">
        {errors[name]}
      </p>
    );

  return { state, formAction, pending, onSubmit, form, pathname, id, values, control, error };
}

/** The error line under a form, with the direct ways to reach Oceania when there are any. */
export function EnquiryError({ fallback }: { fallback: EnquiryFallback }) {
  return (
    <>
      {ENQUIRY_MESSAGES.error}
      {fallback.call && (
        <>
          {" "}
          <a href={fallback.call} className="link">
            Call us
          </a>
        </>
      )}
      {fallback.whatsapp && (
        <>
          {" "}
          <a href={fallback.whatsapp} className="link">
            Message us on WhatsApp
          </a>
        </>
      )}
    </>
  );
}
