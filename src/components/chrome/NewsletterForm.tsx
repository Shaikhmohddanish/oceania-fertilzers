"use client";

import { usePathname } from "next/navigation";
import { useActionState, useId } from "react";
import { submitSubscribe } from "@/actions/subscribe";
import { SpamGuards, useFillTiming } from "@/components/forms/spam-guards";
import { Button } from "@/components/ui/Button";
import { CONSENT_TEXT } from "@/lib/forms/consent";
import { initialFormState } from "@/lib/forms/state";

const MESSAGES = {
  success: "You're subscribed. We'll write when there's something useful to share.",
  error: "We couldn't save that just now. Please try again in a minute.",
} as const;

/** The footer's newsletter sign-up: a server action, so it works without JavaScript. */
export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(submitSubscribe, initialFormState);
  const onSubmit = useFillTiming();
  const pathname = usePathname();
  const id = useId();
  const emailError = state.fieldErrors?.email;
  const consentError = state.fieldErrors?.consent;
  const message = state.status === "success" || state.status === "error" ? MESSAGES[state.status] : "";

  return (
    <form aria-label="Newsletter" action={formAction} onSubmit={onSubmit} className="newsletter">
      <p className="newsletter__title">Subscribe to our newsletter</p>
      <input type="hidden" name="page" value={pathname} />
      <SpamGuards />
      <div className="field">
        <label htmlFor={`${id}-email`} className="field__label">
          Email address
        </label>
        <div className="newsletter__row">
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            className="input"
            placeholder="name@example.com"
            defaultValue={state.values?.email ?? ""}
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? `${id}-email-error` : undefined}
          />
          <Button type="submit" variant="primary" loading={pending}>
            Subscribe
          </Button>
        </div>
        {emailError && (
          <p id={`${id}-email-error`} className="field__error">
            {emailError}
          </p>
        )}
      </div>
      <label className="checkbox">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          defaultChecked={state.values?.consent === "yes"}
          aria-invalid={consentError ? true : undefined}
          aria-describedby={consentError ? `${id}-consent-error` : undefined}
        />
        <span>{CONSENT_TEXT}</span>
      </label>
      {consentError && (
        <p id={`${id}-consent-error`} className="field__error">
          {consentError}
        </p>
      )}
      <p role="status" className="newsletter__status">
        {message}
      </p>
    </form>
  );
}
