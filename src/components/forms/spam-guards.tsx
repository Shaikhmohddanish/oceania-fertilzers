"use client";

import { useCallback, useEffect, useRef, type FormEvent } from "react";
import { HONEYPOT_FIELD, TIMING_FIELD } from "@/lib/forms/guards";

/**
 * Measures, on the visitor's own device, how long the form was open before
 * it was sent, and writes it into the hidden timing field on submit. Without
 * JavaScript the field stays empty, which the server allows. A form that only
 * appears on demand (in a dialog) counts from when the page opened instead,
 * so a quick visitor with autofill is not taken for a bot.
 */
export function useFillTiming(from: "mount" | "page" = "mount") {
  const openedAt = useRef<number | null>(null);
  useEffect(() => {
    openedAt.current = from === "page" ? 0 : performance.now();
  }, [from]);

  return useCallback((event: FormEvent<HTMLFormElement>) => {
    const field = event.currentTarget.elements.namedItem(TIMING_FIELD);
    if (field instanceof HTMLInputElement && openedAt.current !== null) {
      field.value = String(Math.round(performance.now() - openedAt.current));
    }
  }, []);
}

/** The honeypot (hidden from people and assistive tech) and the timing field. */
export function SpamGuards() {
  return (
    <>
      <div className="visually-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name={TIMING_FIELD} defaultValue="" />
    </>
  );
}
