"use server";

import { CONSENT_VERSION } from "@/lib/forms/consent";
import { isBot } from "@/lib/forms/guards";
import { subscribeSchema } from "@/lib/forms/schema";
import { deliver, getSinks } from "@/lib/forms/sinks";
import type { FormState } from "@/lib/forms/state";
import { fieldErrors, formValues } from "@/lib/forms/submission";
import { formatIST } from "@/lib/forms/time";

/** Newsletter sign-ups, saved to the Subscribers tab. Works without JavaScript. */
export async function submitSubscribe(_previous: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { status: "success" };

  const values = formValues(form);
  const parsed = subscribeSchema.safeParse(values);
  if (!parsed.success) return { status: "invalid", fieldErrors: fieldErrors(parsed.error), values };

  const { ok } = await deliver(
    {
      kind: "subscriber",
      receivedAt: formatIST(new Date()),
      email: parsed.data.email,
      page: parsed.data.page ?? "",
      consentVersion: CONSENT_VERSION,
    },
    getSinks("subscriber"),
  );
  return ok ? { status: "success" } : { status: "error", values };
}
