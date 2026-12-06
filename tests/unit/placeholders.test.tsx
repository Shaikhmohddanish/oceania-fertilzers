// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NewsletterForm } from "@/components/chrome/NewsletterForm";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FarmForm } from "@/components/contact/FarmForm";

vi.mock("next/navigation", () => ({ usePathname: () => "/contact" }));
vi.mock("@/actions/enquiry", () => ({ submitEnquiry: vi.fn(async () => ({ status: "idle" })) }));
vi.mock("@/actions/subscribe", () => ({ submitSubscribe: vi.fn(async () => ({ status: "idle" })) }));

afterEach(cleanup);

/** Each field keeps its visible label; the placeholder only hints at what goes in it. */
function expectHints(hints: [label: string | RegExp, placeholder: string][]) {
  for (const [label, placeholder] of hints) {
    expect(screen.getByLabelText(label)).toHaveAttribute("placeholder", placeholder);
  }
}

describe("form placeholders", () => {
  it("hint at each field of the contact form", () => {
    render(<EnquiryForm products={[{ slug: "halad-special", name: "Halad Special" }]} />);
    expectHints([
      ["Full name", "Enter your full name"],
      ["Mobile number", "10-digit mobile number"],
      [/Email address/, "name@example.com"],
      [/Crop/, "For example, turmeric"],
      ["Message", "Tell us about your crop, your field or your question"],
    ]);
  });

  it("hint at each field of the farm form", () => {
    render(<FarmForm />);
    expectHints([
      ["Your name", "Enter your full name"],
      ["Village or town", "Where your farm is"],
      [/Crop/, "For example, turmeric"],
      [/Area in acres/, "For example, 2.5"],
      ["Mobile number", "10-digit mobile number"],
    ]);
  });

  it("show an example address in the newsletter sign-up", () => {
    render(<NewsletterForm />);
    expectHints([["Email address", "name@example.com"]]);
  });
});
