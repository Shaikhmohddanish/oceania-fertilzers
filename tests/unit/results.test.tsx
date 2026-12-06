// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { FarmerDetails } from "@/components/results/FarmerDetails";
import { FoldedList } from "@/components/results/FoldedList";
import { ResultCard } from "@/components/results/ResultCard";
import { FieldResults } from "@/components/testimonials/FieldResults";
import type { Result } from "@/content/types";

afterEach(cleanup);

const photo = (label: string) => ({
  src: { src: `/${label}.webp`, width: 142, height: 106, blurDataURL: "data:image/webp;base64,AAAA" },
  alt: `Soybean plot ${label.toLowerCase()} treatment`,
  label,
});

const result = (fields: Partial<Result> = {}): Result => ({
  id: "r1",
  crop: "soybean",
  products: ["bingorhiza", "sanjivani-n"],
  place: { village: "Bori", taluka: "Kalamnuri", district: "Hingoli" },
  season: "Kharif 2024",
  sowingDate: "2024-06-12",
  acres: 2,
  caption: "Stronger root development and more uniform plant growth.",
  remarks: "Plants stayed green through the dry spell.",
  farmerName: "Santosh Patil",
  before: photo("Before"),
  after: photo("After"),
  ...fields,
});

const terms = () => screen.getAllByRole("term").map((term) => term.textContent);

describe("FarmerDetails", () => {
  it("is a native disclosure named Farmer details", () => {
    const { container } = render(<FarmerDetails result={result()} />);
    expect(container.querySelector("details > summary")).toHaveTextContent("Farmer details");
  });

  it("lists name, place, crop and area, products, sowing date and remarks", () => {
    render(<FarmerDetails result={result()} />);
    expect(terms()).toEqual(["Name", "Place", "Crop and area", "Products", "Sowing date", "Remarks"]);
    for (const value of ["Santosh Patil", "Bori, Kalamnuri, Hingoli", "Soybean, 2 acres", "BINGOrhiza and Sanjivani N", "12 June 2024", "Plants stayed green through the dry spell."]) {
      expect(screen.getByText(value)).toBeInTheDocument();
    }
  });

  it("never carries a phone or mobile field", () => {
    const { container } = render(<FarmerDetails result={result()} />);
    expect(container.textContent).not.toMatch(/phone|mobile/i);
  });

  it("leaves out what a result does not record", () => {
    render(<FarmerDetails result={result({ farmerName: undefined, sowingDate: undefined, remarks: undefined, acres: undefined })} />);
    expect(terms()).toEqual(["Place", "Crop and area", "Products"]);
    expect(screen.getByText("Soybean")).toBeInTheDocument();
  });
});

describe("ResultCard", () => {
  it("in full shows the crop, the products used, place and season, the comparison, the caption and the farmer details", () => {
    render(<ResultCard result={result()} variant="full" />);
    const card = screen.getByRole("article");
    expect(within(card).getByRole("heading", { name: "Soybean" })).toBeInTheDocument();
    expect(within(card).getByRole("link", { name: "BINGOrhiza" })).toHaveAttribute("href", "/products/bingorhiza");
    expect(within(card).getByText("Bori, Hingoli")).toBeInTheDocument();
    expect(within(card).getByText("Kharif 2024")).toBeInTheDocument();
    expect(within(card).getByRole("slider", { name: "Before and after" })).toBeInTheDocument();
    expect(within(card).getByText("Farmer details")).toBeInTheDocument();
  });

  it("compact leaves the farmer details out", () => {
    render(<ResultCard result={result()} />);
    expect(screen.queryByText("Farmer details")).toBeNull();
  });
});

describe("FieldResults", () => {
  it("shows nothing, not even its heading, when there are no results (the live site until real ones arrive)", () => {
    const { container } = render(<FieldResults results={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

// "Focused choices + detail on demand" (the proposal; the client added "education / understanding").
describe("FoldedList", () => {
  const items = Array.from({ length: 6 }, (_, i) => ({ key: `r${i}`, node: <p>{`Result ${i + 1}`}</p> }));
  const labels = { moreLabel: "Show all 6 results", lessLabel: "Show fewer results" };

  it("shows the first row and folds the rest behind a toggle", async () => {
    const user = userEvent.setup();
    render(<FoldedList items={items} visible={3} {...labels} />);
    const toggle = screen.getByRole("button", { name: "Show all 6 results" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    await user.click(toggle);
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
    expect(screen.getByRole("button", { name: "Show fewer results" })).toHaveAttribute("aria-expanded", "true");
  });

  it("needs no toggle for a row or less", () => {
    render(<FoldedList items={items.slice(0, 3)} visible={3} {...labels} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("shows everything before scripts run", () => {
    const html = renderToString(<FoldedList items={items} visible={3} {...labels} />);
    expect(html).toContain("Result 6");
    expect(html).not.toContain("hidden");
    expect(html).not.toContain("Show all");
  });
});
