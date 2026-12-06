/**
 * Hidden field that people never see and bots tend to fill in. Its name must
 * mean nothing to browser autofill, or real visitors' forms get flagged.
 */
export const HONEYPOT_FIELD = "oc_hp";

/**
 * Milliseconds between the form becoming interactive and its submission,
 * measured entirely on the visitor's device. Comparing a client timestamp
 * with server time would misjudge phones whose clocks are off. Absent when
 * JavaScript is off, which is allowed.
 */
export const TIMING_FIELD = "elapsed";
export const MIN_FILL_MS = 3000;

export function isBot(form: FormData): boolean {
  const honeypot = form.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;

  const timing = form.get(TIMING_FIELD);
  if (timing === null || timing === "") return false;
  if (typeof timing !== "string") return true;

  const elapsed = Number(timing);
  return !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS;
}
