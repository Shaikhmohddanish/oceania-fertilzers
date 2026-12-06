import { z } from "zod";
import { INTEREST_KEYS } from "./interests";

const SINGLE_LINE = /^[^\r\n]*$/;
const AREA_ERROR = "Enter the area in acres, from 0 to 10,000";

const emptyToUndefined = (value: unknown) => (typeof value === "string" && value.trim() === "" ? undefined : value);

function requiredLine(max: number, message: string) {
  return z.string().trim().min(1, message).max(max, `Keep this under ${max} characters`).regex(SINGLE_LINE, "Use a single line");
}

function optionalLine(max: number) {
  return z.preprocess(
    emptyToUndefined,
    z.string().trim().max(max, `Keep this under ${max} characters`).regex(SINGLE_LINE, "Use a single line").optional(),
  );
}

const mobile = z
  .string()
  .trim()
  .min(1, "Enter your mobile number")
  .regex(/^\+?\d[\d -]*\d$/, "Enter a valid mobile number")
  .refine((value) => {
    const digits = value.replace(/\D/g, "").length;
    return digits >= 8 && digits <= 15;
  }, "Enter a valid mobile number");

const optionalEmail = z.preprocess(emptyToUndefined, z.email("Enter a valid email address").max(254).optional());

const contactEnquiry = z.object({
  form: z.literal("contact"),
  name: requiredLine(120, "Enter your name"),
  mobile,
  email: optionalEmail,
  role: z.enum(["farmer", "agent", "distributor"], { error: "Choose farmer, agent or distributor" }),
  crop: optionalLine(60),
  product: optionalLine(60),
  message: z.string().trim().min(1, "Write your message").max(2000, "Keep your message under 2,000 characters"),
  page: optionalLine(200),
});

const farmEnquiry = z.object({
  form: z.literal("farm"),
  name: requiredLine(120, "Enter your name"),
  village: requiredLine(120, "Enter your village or town"),
  mobile,
  email: optionalEmail,
  crop: optionalLine(60),
  acres: z.preprocess(
    (value) => (emptyToUndefined(value) === undefined ? undefined : Number(value)),
    z.number({ error: AREA_ERROR }).min(0, AREA_ERROR).max(10000, AREA_ERROR).optional(),
  ),
  page: optionalLine(200),
});

// "Request a callback": just enough to call back, and what the call is about.
const callbackRequest = z.object({
  form: z.literal("callback"),
  name: requiredLine(120, "Enter your name"),
  mobile,
  interest: z.enum(INTEREST_KEYS, { error: "Choose what you'd like" }),
  product: optionalLine(60),
  page: optionalLine(200),
});

export const enquirySchema = z.discriminatedUnion("form", [contactEnquiry, farmEnquiry, callbackRequest]);
export type Enquiry = z.infer<typeof enquirySchema>;

export const subscribeSchema = z.object({
  email: z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : value),
    z.email("Enter a valid email address").max(254),
  ),
  consent: z.literal("yes", { error: "Tick the box to agree" }),
  page: optionalLine(200),
});
