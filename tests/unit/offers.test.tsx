// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Offers } from "@/components/home/Offers";
import { offers, offersSection } from "@/content/home";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
vi.mock("@/actions/enquiry", () => ({ submitEnquiry: vi.fn(async () => ({ status: "idle" })) }));

afterEach(cleanup);

describe("Offers", () => {
  it("asks where to start and gives each offer one action", () => {
    render(<Offers section={offersSection} items={offers} hasVideos={false} />);
    expect(screen.getByRole("heading", { level: 2, name: "Where would you like to start?" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Order direct", "Crop advice", "Field visits and demos"]);
    expect(screen.getByRole("link", { name: "Choose a product" })).toHaveAttribute("href", "/products");
  });

  it("leaves out the farmer videos until there are some", () => {
    render(<Offers section={offersSection} items={offers} hasVideos={false} />);
    expect(screen.queryByRole("heading", { name: "Farmer videos" })).toBeNull();
    cleanup();
    render(<Offers section={offersSection} items={offers} hasVideos />);
    expect(screen.getByRole("heading", { level: 3, name: "Farmer videos" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Watch the videos" })).toHaveAttribute("href", "/blog#videos-title");
  });

  it.each([
    ["Ask for advice", "Ask for crop advice", "Crop advice"],
    ["Request a visit", "Request a field visit", "Field visit or demo"],
  ])("%s opens a callback with its choice made", async (action, title, choice) => {
    const user = userEvent.setup();
    render(<Offers section={offersSection} items={offers} hasVideos={false} />);
    await user.click(screen.getByRole("button", { name: action }));
    const dialog = screen.getByRole("dialog", { name: title });
    expect(within(dialog).getByRole("radio", { name: choice })).toBeChecked();
  });
});
