// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProductRange } from "@/components/home/ProductRange";
import type { Product } from "@/content/types";

afterEach(cleanup);

const packshot = (name: string) => ({
  src: { src: `/${name}.jpg`, width: 588, height: 877, blurDataURL: "data:image/jpeg;base64,AAAA" },
  alt: `${name} pack`,
});

const product = (fields: Partial<Product> & Pick<Product, "slug" | "name">): Product => ({
  category: "biostimulant",
  summary: "A one-line summary.",
  description: ["A paragraph."],
  methods: [],
  images: [packshot(fields.slug)],
  featured: true,
  order: 1,
  ...fields,
});

const products = [
  product({ slug: "halad-special", name: "Halad Special", packaging: "5 litre can", dosage: "5 litres per acre" }),
  product({ slug: "waves", name: "WAVES", category: "mycorrhiza", order: 2 }),
  product({ slug: "bingorhiza", name: "BINGOrhiza", category: "mycorrhiza", order: 3 }),
  product({ slug: "sanjivani-n", name: "Sanjivani N", category: "biofertilizer", order: 4 }),
];

describe("ProductRange", () => {
  it("is a region under the skeleton's heading, with a link to the whole range", () => {
    render(<ProductRange products={products} />);
    const region = screen.getByRole("region", { name: "Solutions for every stage of growth" });
    expect(within(region).getByRole("link", { name: "View all products" })).toHaveAttribute("href", "/products");
  });

  it("links each card by the product's name alone", () => {
    render(<ProductRange products={products} />);
    for (const p of products) {
      expect(screen.getByRole("link", { name: p.name })).toHaveAttribute("href", `/products/${p.slug}`);
    }
  });

  it("names each product's category in words", () => {
    render(<ProductRange products={products} />);
    expect(screen.getByText("Biostimulant")).toBeInTheDocument();
    expect(screen.getAllByText("Mycorrhiza")).toHaveLength(2);
    expect(screen.getByText("Biofertilizer")).toBeInTheDocument();
  });

  it("lists the lead product's packaging and dosage", () => {
    render(<ProductRange products={products} />);
    const lead = screen.getByRole("link", { name: "Halad Special" }).closest("article");
    expect(lead).not.toBeNull();
    expect(within(lead!).getByText("5 litre can")).toBeInTheDocument();
    expect(within(lead!).getByText("5 litres per acre")).toBeInTheDocument();
  });

  it("leaves out specs the lead product does not have, never printing undefined", () => {
    render(<ProductRange products={[product({ slug: "plain", name: "Plain" })]} />);
    expect(screen.queryByText("Packaging")).toBeNull();
    expect(screen.queryByText("Dosage")).toBeNull();
    expect(document.body.textContent).not.toContain("undefined");
  });
});
