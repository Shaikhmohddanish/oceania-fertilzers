"use server";

import { isBot } from "@/lib/forms/guards";
import { INTERESTS } from "@/lib/forms/interests";
import type { EnquiryRecord } from "@/lib/forms/records";
import { enquirySchema } from "@/lib/forms/schema";
import { deliver, getSinks } from "@/lib/forms/sinks";
import type { FormState } from "@/lib/forms/state";
import { fieldErrors, formValues } from "@/lib/forms/submission";
import { formatIST } from "@/lib/forms/time";

/** Contact-page and farm-CTA enquiries, and callback requests. Works without JavaScript. */
export async function submitEnquiry(_previous: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { status: "success" };

  const values = formValues(form);
  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) return { status: "invalid", fieldErrors: fieldErrors(parsed.error), values };

  const data = parsed.data;
  const shared = { kind: "enquiry" as const, receivedAt: formatIST(new Date()), page: data.page ?? "", name: data.name, mobile: data.mobile };
  const record: EnquiryRecord =
    data.form === "contact"
      ? { ...shared, form: "contact", role: data.role, email: data.email, crop: data.crop, product: data.product, message: data.message }
      : data.form === "farm"
        ? { ...shared, form: "farm", role: "farmer", email: data.email, crop: data.crop, village: data.village, acres: data.acres?.toString() }
        : { ...shared, form: "callback", role: "", interest: INTERESTS[data.interest], product: data.product };

  const { ok } = await deliver(record, getSinks("enquiry"));
  return ok ? { status: "success" } : { status: "error", values };
}
