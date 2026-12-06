// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactBar } from "@/components/chrome/ContactBar";
import { CallbackButton } from "@/components/contact/CallbackButton";
import type { Contacts, SiteSettings } from "@/content/types";

const { submitEnquiry } = vi.hoisted(() => ({ submitEnquiry: vi.fn(async () => ({ status: "success" })) }));
vi.mock("next/navigation", () => ({ usePathname: () => "/products/halad-special" }));
vi.mock("@/actions/enquiry", () => ({ submitEnquiry }));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const ORDER = {
  label: "Order Halad Special",
  title: "Order Halad Special",
  interest: "order",
  product: "Halad Special",
  fallbackHref: "/contact?product=halad-special",
} as const;

describe("CallbackButton", () => {
  it("is a plain link to its fallback page before scripts run", () => {
    const html = renderToString(<CallbackButton label="Request a callback" title="Request a callback" fallbackHref="/contact" />);
    expect(html).toContain('href="/contact"');
    expect(html).not.toContain("aria-haspopup");
  });

  it("opens a dialog named by its title, with the interest chosen and the product attached", async () => {
    const user = userEvent.setup();
    render(<CallbackButton {...ORDER} intro="Leave your number and our team will call to take your order." />);
    const trigger = screen.getByRole("button", { name: "Order Halad Special" });
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");

    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Order Halad Special" });
    expect(within(dialog).getByText("Leave your number and our team will call to take your order.")).toBeInTheDocument();
    expect(within(dialog).getByRole("radio", { name: "Order products" })).toBeChecked();
    expect(dialog.querySelector('input[type="hidden"][name="product"]')).toHaveValue("Halad Special");
    expect(dialog.querySelector('input[type="hidden"][name="form"]')).toHaveValue("callback");
    expect(within(dialog).getByLabelText("Your name")).toHaveAttribute("placeholder", "Enter your full name");
    expect(within(dialog).getByLabelText("Mobile number")).toHaveAttribute("placeholder", "10-digit mobile number");
    expect(within(dialog).getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy");
  });

  it("closes on Escape and hands focus back to the button", async () => {
    const user = userEvent.setup();
    render(<CallbackButton {...ORDER} />);
    const trigger = screen.getByRole("button", { name: "Order Halad Special" });
    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("leaves the choice open when nothing is preset", async () => {
    const user = userEvent.setup();
    render(<CallbackButton label="Request a callback" title="Request a callback" fallbackHref="/contact" />);
    await user.click(screen.getByRole("button", { name: "Request a callback" }));
    const dialog = screen.getByRole("dialog", { name: "Request a callback" });
    for (const choice of ["Order products", "Crop advice", "Field visit or demo", "Something else"]) {
      expect(within(dialog).getByRole("radio", { name: choice })).not.toBeChecked();
    }
    expect(dialog.querySelector('input[name="product"]')).toBeNull();
  });

  // The form only exists once the dialog opens; timing it from then would take a
  // quick visitor (autofilled name and number, preset choice) for a bot.
  it("times the request from when the page opened, not from when the dialog did", async () => {
    const now = vi.spyOn(performance, "now").mockReturnValue(9000);
    const user = userEvent.setup();
    render(<CallbackButton {...ORDER} />);
    await user.click(screen.getByRole("button", { name: "Order Halad Special" }));
    const dialog = screen.getByRole("dialog", { name: "Order Halad Special" });
    now.mockReturnValue(10000);
    fireEvent.submit(dialog.querySelector("form")!);
    await waitFor(() => expect(submitEnquiry).toHaveBeenCalled());
    const sent = (submitEnquiry.mock.calls.at(-1) as unknown[])[1] as FormData;
    expect(sent.get("elapsed")).toBe("10000");
    expect(sent.get("form")).toBe("callback");
  });
});

const CONTACTS: Contacts = { address: "Hingoli", phone: "+91 98812 34567", whatsapp: "+91 98812 34567", email: "team@oceania.example", support: [] };
const site = (contacts: Contacts | null): SiteSettings => ({ name: "Oceania Fertilizers", tagline: "Premium agri input solutions", contacts, social: {} });

describe("ContactBar", () => {
  it("offers only a callback until Oceania's numbers are confirmed", () => {
    for (const contacts of [null, { ...CONTACTS, phone: "+91 XXXXX XXXXX", whatsapp: "+91 XXXXX XXXXX" }]) {
      render(<ContactBar site={site(contacts)} />);
      expect(screen.getByRole("button", { name: "Request a callback" })).toBeInTheDocument();
      expect(screen.queryAllByRole("link")).toHaveLength(0);
      cleanup();
    }
  });

  it("adds a call and a WhatsApp link for real numbers", () => {
    render(<ContactBar site={site(CONTACTS)} />);
    expect(screen.getByRole("link", { name: "Call Oceania" })).toHaveAttribute("href", "tel:+919881234567");
    expect(screen.getByRole("link", { name: "Message Oceania on WhatsApp" }).getAttribute("href")).toMatch(/^https:\/\/wa\.me\/919881234567/);
    expect(screen.getByRole("button", { name: "Request a callback" })).toBeInTheDocument();
  });
});
