// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { ProductSpecs } from "@/components/products/ProductSpecs";
import { ReadMore } from "@/components/products/ReadMore";
import type { Product } from "@/content/types";

afterEach(cleanup);

const product = (fields: Partial<Product> = {}): Product => ({
  slug: "x",
  name: "X",
  category: "biostimulant",
  summary: "A summary.",
  description: ["A paragraph."],
  methods: [],
  images: [],
  featured: false,
  order: 1,
  ...fields,
});

describe("ProductSpecs", () => {
  it("lists packaging, dosage and method of application when known", () => {
    render(<ProductSpecs product={product({ packaging: "5 litre can", dosage: "5 litres per acre", application: "Drenching or drip irrigation" })} />);
    for (const [term, value] of [
      ["Packaging", "5 litre can"],
      ["Dosage", "5 litres per acre"],
      ["Method of application", "Drenching or drip irrigation"],
    ]) {
      expect(screen.getByText(term)).toBeInTheDocument();
      expect(screen.getByText(value)).toBeInTheDocument();
    }
  });

  it("leaves out what the product does not have, never printing undefined", () => {
    const { container } = render(<ProductSpecs product={product({ packaging: "300 g pouch" })} />);
    expect(screen.queryByText("Dosage")).toBeNull();
    expect(screen.queryByText("Method of application")).toBeNull();
    expect(container.textContent).not.toContain("undefined");
  });

  it("always names the category first", () => {
    render(<ProductSpecs product={product()} />);
    const terms = screen.getAllByRole("term").map((term) => term.textContent);
    expect(terms).toEqual(["Category"]);
    expect(screen.getByText("Biostimulant")).toBeInTheDocument();
  });
});

describe("ReadMore", () => {
  const long = ["A first paragraph that goes on for a while about the product and how it is used in the field.", "A second paragraph."];

  it("keeps the whole description in the page and toggles how much of it shows", async () => {
    const user = userEvent.setup();
    render(<ReadMore paragraphs={long} />);
    expect(screen.getByText("A second paragraph.")).toBeInTheDocument();
    const toggle = screen.getByRole("button", { name: "Read more" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("A second paragraph.")).toHaveAttribute("hidden", "until-found");
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Read less" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("A second paragraph.")).not.toHaveAttribute("hidden");
  });

  it("offers no toggle for one short paragraph", () => {
    render(<ReadMore paragraphs={["WAVES is a mycorrhizal biofertilizer."]} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
