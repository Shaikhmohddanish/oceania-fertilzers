import { appendFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { siteEnv } from "@/lib/env";
import { sendEnquiryAlert } from "./mailer";
import { enquiryRow, subscriberRow, type SubmissionRecord } from "./records";
import { appendRow } from "./sheets";

export type { EnquiryRecord, SubmissionRecord, SubscriberRecord } from "./records";

export type Sink = { name: string; send(record: SubmissionRecord): Promise<void> };

const sheetsSink: Sink = {
  name: "sheets",
  send: (record) =>
    record.kind === "enquiry" ? appendRow("Enquiries", enquiryRow(record)) : appendRow("Subscribers", subscriberRow(record)),
};

const mailSink: Sink = {
  name: "mail",
  send: async (record) => {
    if (record.kind === "enquiry") await sendEnquiryAlert(record);
  },
};

const consoleSink: Sink = {
  name: "console",
  send: async (record) => {
    console.info(`forms: [development] ${JSON.stringify(record)}`);
  },
};

/** One JSON line per record, so end-to-end tests can prove delivery. */
function fileSink(path: string): Sink {
  return {
    name: "file",
    send: async (record) => {
      await mkdir(dirname(path), { recursive: true });
      await appendFile(path, `${JSON.stringify(record)}\n`, "utf8");
    },
  };
}

const configured = (...keys: string[]) => keys.every((key) => Boolean(process.env[key]));

/** Where a submission goes. Credentials are read at runtime, never baked into the build. */
export function getSinks(kind: SubmissionRecord["kind"]): Sink[] {
  const sinks: Sink[] = [];
  if (configured("GOOGLE_SERVICE_ACCOUNT_EMAIL", "GOOGLE_PRIVATE_KEY", "GOOGLE_SHEET_ID")) sinks.push(sheetsSink);
  if (kind === "enquiry" && configured("SMTP_HOST", "SMTP_FROM", "ENQUIRY_TO")) sinks.push(mailSink);

  const testFile = process.env.FORMS_TEST_SINK_FILE;
  if (testFile) {
    if (siteEnv() === "production") console.error("forms: FORMS_TEST_SINK_FILE is ignored in production");
    else sinks.push(fileSink(testFile));
  }

  if (sinks.length === 0 && siteEnv() === "development") sinks.push(consoleSink);
  return sinks;
}

/** Sends to every sink; succeeds if at least one accepted the record. */
export async function deliver(record: SubmissionRecord, sinks: Sink[]): Promise<{ ok: boolean; failed: string[] }> {
  if (sinks.length === 0) {
    console.error(`forms: no sinks configured; ${record.kind} from ${record.page || "unknown page"} was not saved`);
    return { ok: false, failed: [] };
  }

  const outcomes = await Promise.allSettled(sinks.map((sink) => sink.send(record)));
  const failed: string[] = [];
  outcomes.forEach((outcome, i) => {
    if (outcome.status === "rejected") {
      failed.push(sinks[i].name);
      console.error(`forms: ${sinks[i].name} sink failed`, outcome.reason);
    }
  });
  return { ok: failed.length < sinks.length, failed };
}
