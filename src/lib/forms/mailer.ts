import nodemailer from "nodemailer";
import type { EnquiryRecord } from "./records";

const LINES: [keyof EnquiryRecord, string][] = [
  ["receivedAt", "Received"],
  ["form", "Form"],
  ["role", "Role"],
  ["name", "Name"],
  ["mobile", "Mobile"],
  ["email", "Email"],
  ["village", "Village"],
  ["crop", "Crop"],
  ["acres", "Area (acres)"],
  ["product", "Product"],
  ["page", "Page"],
  ["message", "Message"],
  ["interest", "Interest"],
];

function enquiryText(record: EnquiryRecord): string {
  return LINES.filter(([key]) => record[key])
    .map(([key, label]) => `${label}: ${record[key]}`)
    .join("\n");
}

/** Emails the team about a new enquiry through the configured SMTP server. */
export async function sendEnquiryAlert(record: EnquiryRecord): Promise<void> {
  const host = process.env.SMTP_HOST;
  const from = process.env.SMTP_FROM;
  const to = process.env.ENQUIRY_TO;
  if (!host || !from || !to) throw new Error("SMTP is not configured");

  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: user ? { user, pass: process.env.SMTP_PASS } : undefined,
  });

  await transport.sendMail({
    from,
    to,
    replyTo: record.email || undefined,
    subject: record.form === "callback" ? `Callback request: ${record.interest}, ${record.name}` : `New enquiry: ${record.role}, ${record.name}`,
    text: enquiryText(record),
  });
}
