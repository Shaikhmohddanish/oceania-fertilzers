import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendEnquiryAlert } from "@/lib/forms/mailer";
import { appendRow } from "@/lib/forms/sheets";
import { deliver, getSinks, type EnquiryRecord, type Sink } from "@/lib/forms/sinks";
import { formatIST } from "@/lib/forms/time";

// Only the external clients are replaced: Google's token exchange and SMTP.
const { sendMail } = vi.hoisted(() => ({
  sendMail: vi.fn<(message: Record<string, unknown>) => Promise<object>>(async () => ({})),
}));
vi.mock("google-auth-library", () => ({
  JWT: class {
    async getAccessToken() {
      return { token: "test-token" };
    }
  },
}));
vi.mock("nodemailer", () => ({ default: { createTransport: () => ({ sendMail }) } }));

const FORM_ENV_KEYS = [
  "GOOGLE_SERVICE_ACCOUNT_EMAIL",
  "GOOGLE_PRIVATE_KEY",
  "GOOGLE_SHEET_ID",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "SMTP_FROM",
  "ENQUIRY_TO",
  "FORMS_TEST_SINK_FILE",
];
const SHEETS_ENV = {
  GOOGLE_SERVICE_ACCOUNT_EMAIL: "forms@oceania-test.iam.gserviceaccount.com",
  GOOGLE_PRIVATE_KEY: "-----BEGIN PRIVATE KEY-----\\nabc\\n-----END PRIVATE KEY-----\\n",
  GOOGLE_SHEET_ID: "sheet123",
};
const SMTP_ENV = {
  SMTP_HOST: "smtp.example.com",
  SMTP_PORT: "587",
  SMTP_USER: "user",
  SMTP_PASS: "pass",
  SMTP_FROM: "Website <web@oceania.example>",
  ENQUIRY_TO: "team@oceania.example",
};

const enquiry: EnquiryRecord = {
  kind: "enquiry",
  receivedAt: "2026-12-06 14:05:09",
  page: "/contact",
  form: "contact",
  role: "farmer",
  name: "Ramesh Jadhav",
  mobile: "+91 98812 34567",
  email: "ramesh@example.com",
  crop: "turmeric",
  product: "halad-special",
  message: "Dosage for turmeric?",
};

function stub(vars: Record<string, string>) {
  for (const [key, value] of Object.entries(vars)) vi.stubEnv(key, value);
}
const names = (sinks: Sink[]) => sinks.map((sink) => sink.name);
const quietErrors = () => vi.spyOn(console, "error").mockImplementation(() => {});
function fakeSink(name: string, fails = false): Sink {
  return {
    name,
    send: vi.fn(async () => {
      if (fails) throw new Error(`${name} is down`);
    }),
  };
}

beforeEach(() => {
  for (const key of FORM_ENV_KEYS) vi.stubEnv(key, undefined);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  sendMail.mockClear();
});

describe("deliver", () => {
  it("sends the record to every sink", async () => {
    const sheets = fakeSink("sheets");
    const mail = fakeSink("mail");
    await deliver(enquiry, [sheets, mail]);
    expect(sheets.send).toHaveBeenCalledWith(enquiry);
    expect(mail.send).toHaveBeenCalledWith(enquiry);
  });

  it("succeeds when at least one sink accepts the record", async () => {
    quietErrors();
    expect(await deliver(enquiry, [fakeSink("sheets", true), fakeSink("mail")])).toEqual({ ok: true, failed: ["sheets"] });
  });

  it("fails when every sink fails", async () => {
    quietErrors();
    expect(await deliver(enquiry, [fakeSink("sheets", true), fakeSink("mail", true)])).toEqual({
      ok: false,
      failed: ["sheets", "mail"],
    });
  });

  it("fails and logs when no sink is configured", async () => {
    const errors = quietErrors();
    expect(await deliver(enquiry, [])).toEqual({ ok: false, failed: [] });
    expect(errors).toHaveBeenCalledWith(expect.stringContaining("forms: no sinks configured"));
  });
});

describe("getSinks", () => {
  it("routes enquiries to Sheets and email when both are configured", () => {
    stub({ ...SHEETS_ENV, ...SMTP_ENV });
    expect(names(getSinks("enquiry"))).toEqual(["sheets", "mail"]);
  });

  it("routes newsletter sign-ups to Sheets only", () => {
    stub({ ...SHEETS_ENV, ...SMTP_ENV });
    expect(names(getSinks("subscriber"))).toEqual(["sheets"]);
  });

  it("falls back to the console in development when nothing is configured", () => {
    vi.stubEnv("BUILD_SITE_ENV", "development");
    expect(names(getSinks("enquiry"))).toEqual(["console"]);
  });

  it("has no sinks in production when nothing is configured", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    expect(getSinks("enquiry")).toEqual([]);
  });

  it("adds the test file sink outside production", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    vi.stubEnv("FORMS_TEST_SINK_FILE", join(tmpdir(), "forms.jsonl"));
    expect(names(getSinks("enquiry"))).toEqual(["file"]);
  });

  it("refuses the test file sink in production", () => {
    quietErrors();
    vi.stubEnv("BUILD_SITE_ENV", "production");
    vi.stubEnv("FORMS_TEST_SINK_FILE", join(tmpdir(), "forms.jsonl"));
    expect(getSinks("enquiry")).toEqual([]);
  });
});

describe("the test file sink", () => {
  it("appends one JSON line per record, creating folders as needed", async () => {
    const file = join(mkdtempSync(join(tmpdir(), "oceania-forms-")), "nested", "forms.jsonl");
    vi.stubEnv("BUILD_SITE_ENV", "review");
    vi.stubEnv("FORMS_TEST_SINK_FILE", file);
    const [sink] = getSinks("enquiry");

    await sink.send(enquiry);
    await sink.send({ ...enquiry, name: "Santosh Patil" });

    const lines = readFileSync(file, "utf8").trim().split("\n").map((line) => JSON.parse(line));
    expect(lines.map((line) => line.name)).toEqual(["Ramesh Jadhav", "Santosh Patil"]);
  });
});

describe("Google Sheets", () => {
  it("appends the row as raw values, so formulas stay plain text", async () => {
    stub(SHEETS_ENV);
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 200 }));

    await appendRow("Enquiries", ["2026-12-06 14:05:09", '=HYPERLINK("https://evil.example")']);

    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe(
      "https://sheets.googleapis.com/v4/spreadsheets/sheet123/values/Enquiries!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS",
    );
    expect(init?.method).toBe("POST");
    expect(new Headers(init?.headers).get("authorization")).toBe("Bearer test-token");
    expect(JSON.parse(String(init?.body))).toEqual({
      values: [["2026-12-06 14:05:09", '=HYPERLINK("https://evil.example")']],
    });
  });

  it("throws when the API rejects the append", async () => {
    stub(SHEETS_ENV);
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("denied", { status: 403 }));
    await expect(appendRow("Subscribers", ["x"])).rejects.toThrow(/403/);
  });

  it("throws when it is not configured", async () => {
    await expect(appendRow("Enquiries", ["x"])).rejects.toThrow(/not configured/);
  });
});

describe("the enquiry email", () => {
  it("goes to the team with the enquirer's details and a reply-to address", async () => {
    stub(SMTP_ENV);
    await sendEnquiryAlert(enquiry);

    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "Website <web@oceania.example>",
        to: "team@oceania.example",
        replyTo: "ramesh@example.com",
        subject: "New enquiry: farmer, Ramesh Jadhav",
      }),
    );
    const text = String(sendMail.mock.calls[0][0].text);
    expect(text).toContain("Mobile: +91 98812 34567");
    expect(text).toContain("Product: halad-special");
    expect(text).toContain("Message: Dosage for turmeric?");
  });

  it("names a callback request and what the visitor asked for", async () => {
    stub(SMTP_ENV);
    await sendEnquiryAlert({ kind: "enquiry", receivedAt: "2026-12-06 14:05:09", page: "/", form: "callback", role: "", name: "Ramesh Jadhav", mobile: "+91 98812 34567", interest: "Crop advice" });

    expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({ subject: "Callback request: Crop advice, Ramesh Jadhav", replyTo: undefined }));
    const text = String(sendMail.mock.calls[0][0].text);
    expect(text).toContain("Interest: Crop advice");
    expect(text).not.toContain("Role:");
  });

  it("throws when SMTP is not configured", async () => {
    await expect(sendEnquiryAlert(enquiry)).rejects.toThrow(/not configured/);
  });
});

describe("formatIST", () => {
  it("formats a moment in India Standard Time", () => {
    expect(formatIST(new Date("2026-12-06T08:35:09Z"))).toBe("2026-12-06 14:05:09");
  });

  it("rolls over to the next day in India before UTC does", () => {
    expect(formatIST(new Date("2026-12-05T20:00:00Z"))).toBe("2026-12-06 01:30:00");
  });
});
