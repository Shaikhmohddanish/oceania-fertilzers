import { describe, expect, it } from "vitest";
import { enquiryRow, type EnquiryRecord } from "@/lib/forms/records";

const contact: EnquiryRecord = {
  kind: "enquiry",
  receivedAt: "2026-12-06 14:05:09",
  page: "/contact",
  form: "contact",
  role: "farmer",
  name: "Ramesh Jadhav",
  mobile: "+91 98812 34567",
  email: "ramesh@example.com",
  crop: "turmeric",
  product: "Halad Special",
  message: "Dosage for turmeric?",
};

const callback: EnquiryRecord = {
  kind: "enquiry",
  receivedAt: "2026-12-06 14:05:09",
  page: "/",
  form: "callback",
  role: "",
  name: "Asha Pawar",
  mobile: "98765 01234",
  interest: "Crop advice",
};

// The Enquiries tab's columns are set up once by hand, so new ones only ever go on the end.
describe("the Enquiries sheet row", () => {
  it("keeps its first twelve columns in their original order", () => {
    expect(enquiryRow(contact).slice(0, 12)).toEqual([
      "2026-12-06 14:05:09",
      "/contact",
      "contact",
      "farmer",
      "Ramesh Jadhav",
      "+91 98812 34567",
      "ramesh@example.com",
      "",
      "turmeric",
      "",
      "Halad Special",
      "Dosage for turmeric?",
    ]);
  });

  it("puts what a callback asked for in a thirteenth, last column", () => {
    const row = enquiryRow(callback);
    expect(row).toHaveLength(13);
    expect(row[2]).toBe("callback");
    expect(row[12]).toBe("Crop advice");
  });

  it("leaves that column empty for other enquiries", () => {
    expect(enquiryRow(contact)).toHaveLength(13);
    expect(enquiryRow(contact)[12]).toBe("");
  });
});
