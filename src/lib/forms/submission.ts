import type { ZodError } from "zod";
import { HONEYPOT_FIELD, TIMING_FIELD } from "./guards";

/**
 * The visitor's own fields as strings: spam-trap fields and the hidden
 * `$ACTION_*` fields Next adds for no-JavaScript posts are left out.
 */
export function formValues(form: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value !== "string") continue;
    if (key === HONEYPOT_FIELD || key === TIMING_FIELD || key.startsWith("$ACTION")) continue;
    values[key] = value;
  }
  return values;
}

/** The first message for each field. */
export function fieldErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form");
    errors[field] ??= issue.message;
  }
  return errors;
}
