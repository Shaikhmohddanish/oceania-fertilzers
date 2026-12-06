/**
 * What a callback request is about: the offers the client confirmed on the
 * brand proposal, in the words the team reads in the Enquiries sheet. Kept
 * free of zod so the callback form in the browser can import it.
 */
export const INTERESTS = {
  order: "Order products",
  advice: "Crop advice",
  visit: "Field visit or demo",
  other: "Something else",
} as const;

export type Interest = keyof typeof INTERESTS;

export const INTEREST_KEYS = Object.keys(INTERESTS) as [Interest, ...Interest[]];
