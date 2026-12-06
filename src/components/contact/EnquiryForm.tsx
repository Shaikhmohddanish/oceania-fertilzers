"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SpamGuards } from "@/components/forms/spam-guards";
import { Button } from "@/components/ui/Button";
import { crops } from "@/content/crops";
import { EnquiryError, useEnquiryForm, type EnquiryFallback } from "./use-enquiry-form";

const ROLES = [
  ["farmer", "Farmer"],
  ["agent", "Agent"],
  ["distributor", "Distributor"],
] as const;

const subscribeNever = () => () => {};

/**
 * The skeleton's "Send us a message": name, email, mobile, who they are,
 * crop, product and message, saved as a contact enquiry. Links into the
 * page choose the role (?role=distributor, from "Become a partner") and the
 * product (?product=halad-special, from a product page). A server action,
 * so it works without JavaScript.
 */
export function EnquiryForm({ products, fallback = {} }: { products: { slug: string; name: string }[]; fallback?: EnquiryFallback }) {
  const { state, formAction, pending, onSubmit, form, pathname, id, values, control, error } = useEnquiryForm();
  // The address, read once the page runs in the browser (it is prerendered without one).
  const search = useSyncExternalStore(
    subscribeNever,
    () => window.location.search,
    () => "",
  );
  const preset = new URLSearchParams(search);
  const presetRole = ROLES.find(([value]) => value === preset.get("role"))?.[0] ?? "";
  const presetProduct = products.find((product) => product.slug === preset.get("product"))?.name ?? "";

  return (
    <form ref={form} aria-labelledby={`${id}-title`} action={formAction} onSubmit={onSubmit} className="enquiry-form">
      <h2 id={`${id}-title`} className="t-section">
        Send us a message
      </h2>
      <input type="hidden" name="form" value="contact" />
      <input type="hidden" name="page" value={pathname} />
      <SpamGuards />
      <div className="field">
        <label htmlFor={`${id}-name`} className="field__label">
          Full name
        </label>
        <input {...control("name")} type="text" autoComplete="name" required maxLength={120} placeholder="Enter your full name" />
        {error("name")}
      </div>
      <div className="field field--half">
        <label htmlFor={`${id}-mobile`} className="field__label">
          Mobile number
        </label>
        <input {...control("mobile")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder="10-digit mobile number" />
        {error("mobile")}
      </div>
      <div className="field field--half">
        <label htmlFor={`${id}-email`} className="field__label">
          Email address <span className="field__hint">optional</span>
        </label>
        <input {...control("email")} type="email" inputMode="email" autoComplete="email" maxLength={254} placeholder="name@example.com" />
        {error("email")}
      </div>
      <div className="field field--half">
        <label htmlFor={`${id}-role`} className="field__label">
          I am a
        </label>
        <select key={`role-${presetRole}`} {...control("role")} defaultValue={values.role ?? presetRole} required>
          <option value="" disabled>
            Choose one
          </option>
          {ROLES.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {error("role")}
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
      <div className="field">
        <label htmlFor={`${id}-product`} className="field__label">
          Product <span className="field__hint">optional</span>
        </label>
        <select key={`product-${presetProduct}`} {...control("product")} defaultValue={values.product ?? presetProduct}>
          <option value="">Not sure yet</option>
          {products.map((product) => (
            <option key={product.slug} value={product.name}>
              {product.name}
            </option>
          ))}
        </select>
        {error("product")}
      </div>
      <div className="field">
        <label htmlFor={`${id}-message`} className="field__label">
          Message
        </label>
        <textarea {...control("message")} className="input input--area" rows={5} required maxLength={2000} placeholder="Tell us about your crop, your field or your question" />
        {error("message")}
      </div>
      <Button type="submit" variant="primary" loading={pending}>
        Send message
      </Button>
      <p className="form-note">
        Our team will respond within 24–48 hours. We use these details only to reply to you.{" "}
        <Link href="/privacy" className="link">
          Privacy policy
        </Link>
      </p>
      <p role="status" className="form-status">
        {state.status === "success" && "Thank you. Your message is with our team."}
        {state.status === "error" && <EnquiryError fallback={fallback} />}
      </p>
    </form>
  );
}
