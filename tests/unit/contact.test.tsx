// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { SocialLinks } from "@/components/contact/SocialLinks";
import { SupportLines } from "@/components/contact/SupportLines";

vi.mock("next/navigation", () => ({ usePathname: () => "/contact" }));
vi.mock("@/actions/enquiry", () => ({
  submitEnquiry: vi.fn(async () => ({
    status: "invalid",
    fieldErrors: { mobile: "Enter a valid mobile number" },
    values: { name: "Asha", mobile: "12", role: "farmer", message: "Hello" },
  })),
}));

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

const PRODUCTS = [
  { slug: "halad-special", name: "Halad Special" },
  { slug: "waves", name: "WAVES" },
];

describe("EnquiryForm", () => {
  it("preselects the role and the product named in the address", () => {
    window.history.replaceState(null, "", "/contact?role=distributor&product=halad-special");
    render(<EnquiryForm products={PRODUCTS} />);
    expect(screen.getByLabelText("I am a")).toHaveValue("distributor");
    expect(screen.getByLabelText(/Product/)).toHaveValue("Halad Special");
  });

  it("ignores a role or product it does not know", () => {
    window.history.replaceState(null, "", "/contact?role=king&product=nope");
    render(<EnquiryForm products={PRODUCTS} />);
    expect(screen.getByLabelText("I am a")).toHaveValue("");
    expect(screen.getByLabelText(/Product/)).toHaveValue("");
  });

  it("ties each error to its field and moves focus to the first one", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm products={PRODUCTS} />);
    await user.type(screen.getByLabelText("Full name"), "Asha");
    await user.type(screen.getByLabelText("Mobile number"), "12");
    await user.selectOptions(screen.getByLabelText("I am a"), "farmer");
    await user.type(screen.getByLabelText("Message"), "Hello");
    await user.click(screen.getByRole("button", { name: "Send message" }));
    const mobile = await screen.findByRole("textbox", { name: "Mobile number" });
    const error = await screen.findByText("Enter a valid mobile number");
    expect(mobile).toHaveAttribute("aria-invalid", "true");
    expect(mobile.getAttribute("aria-describedby")).toBe(error.id);
    expect(mobile).toHaveFocus();
  });
});

describe("SupportLines", () => {
  it("names each line with its number and hours, calling only a real number", () => {
    render(
      <SupportLines
        lines={[
          { label: "Agent support", phone: "+91 98765 43210", hours: "9am to 6pm" },
          { label: "Farmer support", phone: "+91 XXXXX XXXXX", hours: "Hours to be confirmed" },
        ]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Agent support" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "+91 98765 43210" })).toHaveAttribute("href", "tel:+919876543210");
    expect(screen.getByText("+91 XXXXX XXXXX").closest("a")).toBeNull();
    expect(screen.getByText("Hours to be confirmed")).toBeInTheDocument();
  });
});

describe("SocialLinks", () => {
  it("links only the networks the client has given", () => {
    render(<SocialLinks social={{ facebook: "https://facebook.com/oceania", linkedin: "https://linkedin.com/company/oceania" }} />);
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(["Facebook", "LinkedIn"]);
    expect(screen.getByRole("link", { name: "Facebook" })).toHaveAttribute("href", "https://facebook.com/oceania");
  });

  it("renders nothing, not even its heading, when none are given", () => {
    const { container } = render(<SocialLinks social={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
