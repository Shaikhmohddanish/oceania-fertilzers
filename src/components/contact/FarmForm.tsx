"use client";

import Link from "next/link";
import { SpamGuards } from "@/components/forms/spam-guards";
import { Button } from "@/components/ui/Button";
import { crops } from "@/content/crops";
import { EnquiryError, useEnquiryForm, type EnquiryFallback } from "./use-enquiry-form";

/**
 * The skeleton's "Let's understand your farm." form: name, village, crop,
 * area and mobile, saved as a farm enquiry. A server action, so it works
 * without JavaScript.
 */
export function FarmForm({ fallback = {} }: { fallback?: EnquiryFallback }) {
  const { state, formAction, pending, onSubmit, form, pathname, id, control, error } = useEnquiryForm();

  return (
    <form ref={form} aria-label="Tell us about your farm" action={formAction} onSubmit={onSubmit} className="farm-form">
      <input type="hidden" name="form" value="farm" />
      <input type="hidden" name="page" value={pathname} />
      <SpamGuards />
      <div className="field">
        <label htmlFor={`${id}-name`} className="field__label">
          Your name
        </label>
        <input {...control("name")} type="text" autoComplete="name" required maxLength={120} placeholder="Enter your full name" />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor={`${id}-village`} className="field__label">
          Village or town
        </label>
        <input {...control("village")} type="text" autoComplete="address-level2" required maxLength={120} placeholder="Where your farm is" />
        {error("village")}
      </div>
      <div className="field field--half">
        <label htmlFor={`${id}-crop`} className="field__label">
          Crop <span className="field__hint">optional</span>
        </label>
        <input {...control("crop")} type="text" list={`${id}-crops`} maxLength={60} placeholder="For example, turmeric" />
        <datalist id={`${id}-crops`}>
          {crops.map((crop) => (
            <option key={crop.slug} value={crop.name} />
          ))}
        </datalist>
        {error("crop")}
      </div>
      <div className="field field--half">
        <label htmlFor={`${id}-acres`} className="field__label">
          Area in acres <span className="field__hint">optional</span>
        </label>
        <input {...control("acres")} type="number" inputMode="decimal" min={0} max={10000} step="any" placeholder="For example, 2.5" />
        {error("acres")}
      </div>
      <div className="field">
        <label htmlFor={`${id}-mobile`} className="field__label">
          Mobile number
        </label>
        <input {...control("mobile")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder="10-digit mobile number" />
        {error("mobile")}
      </div>
      <Button type="submit" variant="primary" loading={pending}>
        Talk to Oceania
      </Button>
      <p className="form-note">
        We use these details only to get back to you.{" "}
        <Link href="/privacy" className="link">
          Privacy policy
        </Link>
      </p>
      <p role="status" className="form-status">
        {state.status === "success" && "Thank you. Our team will call you soon."}
        {state.status === "error" && <EnquiryError fallback={fallback} />}
      </p>
    </form>
  );
}
