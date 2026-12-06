export type EnquiryRecord = {
  kind: "enquiry";
  /** India Standard Time, "YYYY-MM-DD HH:mm:ss". */
  receivedAt: string;
  page: string;
  form: "contact" | "farm" | "callback";
  role: string;
  name: string;
  mobile: string;
  email?: string;
  village?: string;
  crop?: string;
  acres?: string;
  product?: string;
  message?: string;
  /** What a callback request is about, in words ("Crop advice"). */
  interest?: string;
};

export type SubscriberRecord = {
  kind: "subscriber";
  receivedAt: string;
  email: string;
  page: string;
  /** Which consent wording the visitor agreed to. */
  consentVersion: string;
};

export type SubmissionRecord = EnquiryRecord | SubscriberRecord;

/** Column order of the "Enquiries" sheet tab. New columns only ever go on the end. */
export function enquiryRow(record: EnquiryRecord): string[] {
  return [
    record.receivedAt,
    record.page,
    record.form,
    record.role,
    record.name,
    record.mobile,
    record.email ?? "",
    record.village ?? "",
    record.crop ?? "",
    record.acres ?? "",
    record.product ?? "",
    record.message ?? "",
    record.interest ?? "",
  ];
}

/** Column order of the "Subscribers" sheet tab. */
export function subscriberRow(record: SubscriberRecord): string[] {
  return [record.receivedAt, record.email, record.page, record.consentVersion];
}
