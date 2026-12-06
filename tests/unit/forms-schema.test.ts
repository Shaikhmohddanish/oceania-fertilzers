import { describe, expect, it } from "vitest";
import type { ZodSafeParseResult } from "zod";
import { enquirySchema, subscribeSchema } from "@/lib/forms/schema";

const contact = {
  form: "contact",
  name: "Ramesh Jadhav",
  mobile: "+91 98812-34567",
  role: "farmer",
  message: "I want to know about Halad Special for turmeric.",
};
const farm = { form: "farm", name: "Santosh Patil", village: "Bori", mobile: "9856321478" };

function errorsOf(result: ZodSafeParseResult<unknown>): Record<string, string> {
  return result.success ? {} : Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message]));
}

describe("contact enquiries", () => {
  it("accept a complete enquiry", () => {
    expect(enquirySchema.safeParse(contact).success).toBe(true);
  });

  it.each(["name", "mobile", "role", "message"])("require %s", (field) => {
    expect(errorsOf(enquirySchema.safeParse({ ...contact, [field]: "" }))).toHaveProperty(field);
  });

  it.each(["98765432", "+91 98765 43210", "+91-98765-43210", "919876543210123"])("accept the mobile number %s", (mobile) => {
    expect(enquirySchema.safeParse({ ...contact, mobile }).success).toBe(true);
  });

  it.each(["9876543", "9876543210123456", "98765abc10", "++919876543210", "98765 43210 +"])("reject the mobile number %s", (mobile) => {
    expect(errorsOf(enquirySchema.safeParse({ ...contact, mobile }))).toHaveProperty("mobile");
  });

  it("only accept farmer, agent or distributor as the role", () => {
    expect(enquirySchema.safeParse({ ...contact, role: "agent" }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...contact, role: "distributor" }).success).toBe(true);
    expect(errorsOf(enquirySchema.safeParse({ ...contact, role: "admin" }))).toHaveProperty("role");
  });

  it("limit the message to 2000 characters", () => {
    expect(enquirySchema.safeParse({ ...contact, message: "a".repeat(2000) }).success).toBe(true);
    expect(errorsOf(enquirySchema.safeParse({ ...contact, message: "a".repeat(2001) }))).toHaveProperty("message");
  });

  it("accept a missing email but reject a malformed one", () => {
    expect(enquirySchema.safeParse({ ...contact, email: "" }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...contact, email: "ramesh@example.com" }).success).toBe(true);
    expect(errorsOf(enquirySchema.safeParse({ ...contact, email: "ramesh@" }))).toHaveProperty("email");
  });

  it("reject line breaks in single-line fields", () => {
    expect(errorsOf(enquirySchema.safeParse({ ...contact, name: "Ramesh\r\nBcc: x@example.com" }))).toHaveProperty("name");
  });

  it("trim surrounding whitespace", () => {
    expect(enquirySchema.parse({ ...contact, name: "  Ramesh Jadhav  " }).name).toBe("Ramesh Jadhav");
  });
});

describe("farm enquiries", () => {
  it("accept a name, village and mobile number alone", () => {
    expect(enquirySchema.safeParse(farm).success).toBe(true);
  });

  it.each(["name", "village", "mobile"])("require %s", (field) => {
    expect(errorsOf(enquirySchema.safeParse({ ...farm, [field]: "" }))).toHaveProperty(field);
  });

  it.each([
    ["", undefined],
    ["0", 0],
    ["2.5", 2.5],
    ["10000", 10000],
  ])("accept the area %j", (acres, expected) => {
    const parsed = enquirySchema.parse({ ...farm, acres });
    expect(parsed.form === "farm" ? parsed.acres : "not a farm enquiry").toEqual(expected);
  });

  it.each(["-1", "10001", "lots"])("reject the area %j", (acres) => {
    expect(errorsOf(enquirySchema.safeParse({ ...farm, acres }))).toHaveProperty("acres");
  });
});

describe("callback requests", () => {
  const callback = { form: "callback", name: "Asha Pawar", mobile: "98765 01234", interest: "advice" };

  it("accept a name, mobile number and what they would like, alone", () => {
    expect(enquirySchema.safeParse(callback).success).toBe(true);
  });

  it.each(["name", "mobile"])("require %s", (field) => {
    expect(errorsOf(enquirySchema.safeParse({ ...callback, [field]: "" }))).toHaveProperty(field);
  });

  it.each(["order", "advice", "visit", "other"])("accept the interest %j", (interest) => {
    expect(enquirySchema.safeParse({ ...callback, interest }).success).toBe(true);
  });

  it("ask what they would like when the interest is missing or unknown", () => {
    expect(errorsOf(enquirySchema.safeParse({ ...callback, interest: "discount" }))).toEqual({ interest: "Choose what you'd like" });
    expect(errorsOf(enquirySchema.safeParse({ ...callback, interest: undefined }))).toEqual({ interest: "Choose what you'd like" });
  });

  it("take the product as a single line", () => {
    expect(enquirySchema.safeParse({ ...callback, interest: "order", product: "Halad Special" }).success).toBe(true);
    expect(errorsOf(enquirySchema.safeParse({ ...callback, product: "Halad\nSpecial" }))).toHaveProperty("product");
  });
});

it("rejects an unknown form type", () => {
  expect(enquirySchema.safeParse({ ...contact, form: "other" }).success).toBe(false);
});

describe("newsletter sign-ups", () => {
  it("accept a valid email with consent", () => {
    expect(subscribeSchema.safeParse({ email: "asha@example.com", consent: "yes" }).success).toBe(true);
  });

  it("require consent", () => {
    expect(errorsOf(subscribeSchema.safeParse({ email: "asha@example.com" }))).toHaveProperty("consent");
  });

  it("require a valid email", () => {
    expect(errorsOf(subscribeSchema.safeParse({ email: "nope", consent: "yes" }))).toHaveProperty("email");
    expect(errorsOf(subscribeSchema.safeParse({ email: "", consent: "yes" }))).toHaveProperty("email");
  });
});
