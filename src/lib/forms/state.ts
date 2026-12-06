export type FormState = {
  status: "idle" | "success" | "error" | "invalid";
  /** First error per field, keyed by field name. */
  fieldErrors?: Record<string, string>;
  /** Submitted values, echoed back so nothing typed is lost. */
  values?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };
