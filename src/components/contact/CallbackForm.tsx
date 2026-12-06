"use client";

import Link from "next/link";
import { SpamGuards } from "@/components/forms/spam-guards";
import { Button } from "@/components/ui/Button";
import { INTEREST_KEYS, INTERESTS, type Interest } from "@/lib/forms/interests";
import { EnquiryError, useEnquiryForm, type EnquiryFallback } from "./use-enquiry-form";

type CallbackFormProps = {
  /** The choice made already, by where the visitor came from (a product page orders). */
  interest?: Interest;
  /** The product's name, sent with an order. */
  product?: string;
  fallback?: EnquiryFallback;
};

/**
 * "Request a callback": a name, a mobile number and what the call is about,
 * saved as a callback enquiry for the team to return. It lives in a dialog,
 * so it times itself from when the page opened.
 */
export function CallbackForm({ interest, product, fallback = {} }: CallbackFormProps) {
  const { state, formAction, pending, onSubmit, form, pathname, id, values, control, error } = useEnquiryForm({ timedFrom: "page" });
  const chosen = values.interest ?? interest;
  const interestError = state.fieldErrors?.interest;

  return (
    <form ref={form} action={formAction} onSubmit={onSubmit} className="callback-form">
      <input type="hidden" name="form" value="callback" />
      <input type="hidden" name="page" value={pathname} />
      {product && <input type="hidden" name="product" value={product} />}
      <SpamGuards />
      <div className="field">
        <label htmlFor={`${id}-name`} className="field__label">
          Your name
        </label>
        <input {...control("name")} type="text" autoComplete="name" required maxLength={120} placeholder="Enter your full name" />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor={`${id}-mobile`} className="field__label">
          Mobile number
        </label>
        <input {...control("mobile")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder="10-digit mobile number" />
        {error("mobile")}
      </div>
      <fieldset className="field choice-list">
        <legend className="field__label">What would you like?</legend>
        {INTEREST_KEYS.map((key) => (
          <label key={key} className="choice">
            <input
              type="radio"
              name="interest"
              value={key}
              defaultChecked={chosen === key}
              required
              aria-invalid={interestError ? true : undefined}
              aria-describedby={interestError ? `${id}-interest-error` : undefined}
            />
            {INTERESTS[key]}
          </label>
        ))}
        {error("interest")}
      </fieldset>
      <Button type="submit" variant="primary" loading={pending}>
        Call me back
      </Button>
      <p className="form-note">
        We call back within 24–48 hours, in Marathi or English. We use your number only to call you.{" "}
        <Link href="/privacy" className="link">
          Privacy policy
        </Link>
      </p>
      <p role="status" className="form-status">
        {state.status === "success" && "Thank you. Our team will call you back."}
        {state.status === "error" && <EnquiryError fallback={fallback} />}
      </p>
    </form>
  );
}
