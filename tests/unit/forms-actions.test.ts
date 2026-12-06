import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitEnquiry } from "@/actions/enquiry";
import { submitSubscribe } from "@/actions/subscribe";
import { HONEYPOT_FIELD } from "@/lib/forms/guards";
import { initialFormState } from "@/lib/forms/state";

// The real file sink records what each action delivers; nothing is mocked.
const FORM_ENV_KEYS = [
  "GOOGLE_SERVICE_ACCOUNT_EMAIL",
  "GOOGLE_PRIVATE_KEY",
  "GOOGLE_SHEET_ID",
  "SMTP_HOST",
  "SMTP_FROM",
  "ENQUIRY_TO",
];
let sinkFile: string;

beforeEach(() => {
  for (const key of FORM_ENV_KEYS) vi.stubEnv(key, undefined);
  sinkFile = join(mkdtempSync(join(tmpdir(), "oceania-actions-")), "forms.jsonl");
  vi.stubEnv("BUILD_SITE_ENV", "review");
  vi.stubEnv("FORMS_TEST_SINK_FILE", sinkFile);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}
function delivered(): Record<string, unknown>[] {
  return existsSync(sinkFile) ? readFileSync(sinkFile, "utf8").trim().split("\n").map((line) => JSON.parse(line)) : [];
}

const contact = {
  form: "contact",
  name: "Ramesh Jadhav",
  mobile: "+91 98812 34567",
  role: "farmer",
  crop: "turmeric",
  message: "Dosage for turmeric?",
  page: "/contact",
  [HONEYPOT_FIELD]: "",
  elapsed: "8000",
};

describe("submitEnquiry", () => {
  it("delivers a valid contact enquiry and reports success", async () => {
    expect(await submitEnquiry(initialFormState, form(contact))).toEqual({ status: "success" });
    expect(delivered()).toEqual([
      expect.objectContaining({
        kind: "enquiry",
        form: "contact",
        role: "farmer",
        name: "Ramesh Jadhav",
        mobile: "+91 98812 34567",
        crop: "turmeric",
        message: "Dosage for turmeric?",
        page: "/contact",
        receivedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/),
      }),
    ]);
  });

  it("records a farm enquiry as coming from a farmer", async () => {
    await submitEnquiry(initialFormState, form({ form: "farm", name: "Santosh Patil", village: "Bori", mobile: "9856321478", acres: "3", elapsed: "5000" }));
    expect(delivered()[0]).toMatchObject({ form: "farm", role: "farmer", village: "Bori", acres: "3" });
  });

  it("records a callback request with what the visitor asked for, in words", async () => {
    const callback = { form: "callback", name: "Asha Pawar", mobile: "98765 01234", interest: "order", product: "Halad Special", page: "/products/halad-special", elapsed: "6000" };
    expect(await submitEnquiry(initialFormState, form(callback))).toEqual({ status: "success" });
    expect(delivered()).toEqual([
      expect.objectContaining({ kind: "enquiry", form: "callback", role: "", name: "Asha Pawar", mobile: "98765 01234", interest: "Order products", product: "Halad Special", page: "/products/halad-special" }),
    ]);
  });

  it("reports an error for a callback request when every sink fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("FORMS_TEST_SINK_FILE", "/dev/null/forms.jsonl");
    const state = await submitEnquiry(initialFormState, form({ form: "callback", name: "Asha Pawar", mobile: "98765 01234", interest: "advice", elapsed: "6000" }));
    expect(state).toMatchObject({ status: "error", values: { name: "Asha Pawar", interest: "advice" } });
  });

  it("delivers a submission sent with JavaScript off (no timing field)", async () => {
    const withoutTiming = Object.fromEntries(Object.entries(contact).filter(([key]) => key !== "elapsed"));
    expect(await submitEnquiry(initialFormState, form(withoutTiming))).toEqual({ status: "success" });
    expect(delivered()).toHaveLength(1);
  });

  it("returns field errors and the submitted values for an invalid enquiry, delivering nothing", async () => {
    const state = await submitEnquiry(initialFormState, form({ ...contact, mobile: "123" }));
    expect(state.status).toBe("invalid");
    expect(state.fieldErrors).toHaveProperty("mobile");
    expect(state.values).toMatchObject({ name: "Ramesh Jadhav", mobile: "123", message: "Dosage for turmeric?" });
    expect(state.values).not.toHaveProperty(HONEYPOT_FIELD);
    expect(state.values).not.toHaveProperty("elapsed");
    expect(delivered()).toEqual([]);
  });

  it("gives bots a quiet success and stores nothing", async () => {
    expect(await submitEnquiry(initialFormState, form({ ...contact, [HONEYPOT_FIELD]: "Spam Traders" }))).toEqual({ status: "success" });
    expect(delivered()).toEqual([]);
  });

  it("reports an error and keeps the values when every sink fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("FORMS_TEST_SINK_FILE", "/dev/null/forms.jsonl");
    const state = await submitEnquiry(initialFormState, form(contact));
    expect(state.status).toBe("error");
    expect(state.values).toMatchObject({ name: "Ramesh Jadhav", message: "Dosage for turmeric?" });
  });

  it("reports an error in production when no sink is configured", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("BUILD_SITE_ENV", "production");
    vi.stubEnv("FORMS_TEST_SINK_FILE", undefined);
    expect((await submitEnquiry(initialFormState, form(contact))).status).toBe("error");
    expect(errors).toHaveBeenCalledWith(expect.stringContaining("forms: no sinks configured"));
  });
});

describe("submitSubscribe", () => {
  it("stores a sign-up with the version of the consent wording", async () => {
    const state = await submitSubscribe(initialFormState, form({ email: "asha@example.com", consent: "yes", page: "/", elapsed: "4000" }));
    expect(state).toEqual({ status: "success" });
    expect(delivered()[0]).toMatchObject({ kind: "subscriber", email: "asha@example.com", page: "/", consentVersion: expect.any(String) });
  });

  it("asks for consent before storing anything", async () => {
    const state = await submitSubscribe(initialFormState, form({ email: "asha@example.com", page: "/" }));
    expect(state.status).toBe("invalid");
    expect(state.fieldErrors).toHaveProperty("consent");
    expect(delivered()).toEqual([]);
  });

  it("gives bots a quiet success", async () => {
    expect(await submitSubscribe(initialFormState, form({ email: "bot@example.com", consent: "yes", [HONEYPOT_FIELD]: "x" }))).toEqual({ status: "success" });
    expect(delivered()).toEqual([]);
  });
});
