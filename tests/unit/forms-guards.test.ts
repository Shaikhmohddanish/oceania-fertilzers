import { describe, expect, it } from "vitest";
import { HONEYPOT_FIELD, isBot } from "@/lib/forms/guards";

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

describe("isBot", () => {
  it("flags a filled honeypot", () => {
    expect(isBot(form({ [HONEYPOT_FIELD]: "Acme Traders", elapsed: "9000" }))).toBe(true);
  });

  it("flags a form submitted within three seconds of opening", () => {
    expect(isBot(form({ [HONEYPOT_FIELD]: "", elapsed: "2999" }))).toBe(true);
  });

  it("allows a form submitted after three seconds", () => {
    expect(isBot(form({ [HONEYPOT_FIELD]: "", elapsed: "3000" }))).toBe(false);
  });

  it("allows a submission with no timing, as sent with JavaScript off", () => {
    expect(isBot(form({ [HONEYPOT_FIELD]: "" }))).toBe(false);
    expect(isBot(form({}))).toBe(false);
  });

  it("flags tampered timing", () => {
    expect(isBot(form({ elapsed: "soon" }))).toBe(true);
    expect(isBot(form({ elapsed: "-5" }))).toBe(true);
  });
});

it("uses a honeypot name that browser autofill will not fill for real visitors", () => {
  expect(HONEYPOT_FIELD).not.toMatch(/company|organi[sz]ation|name|mail|phone|tel|address|street|city|zip|postal|url|website|org/i);
});
