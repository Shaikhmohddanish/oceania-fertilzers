import { describe, expect, it, vi } from "vitest";
import type { Result } from "@/content/types";
import { getGalleryFilters } from "@/lib/content";
import { filterResults } from "@/lib/filter-results";

const result = (id: string, crop: string, products: string[]) => ({ id, crop, products }) as unknown as Result;

const results = [
  result("a", "cotton", ["nutrisac", "sanjivani-n"]),
  result("b", "soybean", ["bingorhiza", "sanjivani-n"]),
  result("c", "cotton", ["micron"]),
];

const ids = (list: Result[]) => list.map((r) => r.id);

describe("filterResults", () => {
  it("keeps every result when no filter is set", () => {
    expect(ids(filterResults(results, {}))).toEqual(["a", "b", "c"]);
  });

  it("keeps one crop", () => {
    expect(ids(filterResults(results, { crop: "cotton" }))).toEqual(["a", "c"]);
  });

  it("keeps the results that used one product", () => {
    expect(ids(filterResults(results, { product: "sanjivani-n" }))).toEqual(["a", "b"]);
  });

  it("combines a crop and a product", () => {
    expect(ids(filterResults(results, { crop: "cotton", product: "sanjivani-n" }))).toEqual(["a"]);
  });

  it("returns nothing for a crop or product no result has", () => {
    expect(filterResults(results, { crop: "banana" })).toEqual([]);
    expect(filterResults(results, { product: "not-a-product" })).toEqual([]);
  });
});

describe("getGalleryFilters", () => {
  it("offers only the crops and products some result uses, by name", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    const { crops, products } = getGalleryFilters();
    expect(crops.map((c) => c.label)).toEqual(["Chili", "Cotton", "Onion", "Soybean", "Sugarcane", "Turmeric"]);
    expect(crops.find((c) => c.label === "Cotton")?.value).toBe("cotton");
    expect(products.map((p) => p.label)).toEqual(["BINGOrhiza", "JADUGAR", "MICRON", "NUTRISAC", "RUSTOM", "Sanjivani N"]);
    vi.unstubAllEnvs();
  });

  it("offers nothing on the live build until there are results", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    expect(getGalleryFilters()).toEqual({ crops: [], products: [] });
    vi.unstubAllEnvs();
  });
});
