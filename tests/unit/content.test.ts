import { afterEach, describe, expect, it, vi } from "vitest";
import type { ApplicationMethod } from "@/content/types";
import {
  APPLICATION_METHODS,
  getFeaturedProducts,
  getMethodsInUse,
  getProduct,
  getProducts,
  getProductsByMethod,
  getResults,
  getResultsForProduct,
  getSite,
  getStories,
  mailHref,
  mergeSamples,
  placeName,
  productNames,
  telHref,
} from "@/lib/content";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("mergeSamples", () => {
  it("returns only real items when samples are hidden", () => {
    expect(mergeSamples(["r1"], ["s1"], false)).toEqual(["r1"]);
    expect(mergeSamples([], ["s1"], false)).toEqual([]);
  });

  it("fills an empty collection with samples when samples are shown", () => {
    expect(mergeSamples([], ["s1", "s2"], true)).toEqual(["s1", "s2"]);
  });

  it("lets real items replace samples once they exist", () => {
    expect(mergeSamples(["r1"], ["s1"], true)).toEqual(["r1"]);
  });
});

describe("products", () => {
  it("are listed in display order", () => {
    const orders = getProducts().map((p) => p.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it("feature Halad Special, WAVES, BINGOrhiza and Sanjivani N on the homepage", () => {
    expect(getFeaturedProducts().map((p) => p.slug)).toEqual(["halad-special", "waves", "bingorhiza", "sanjivani-n"]);
  });

  it("respect the featured limit", () => {
    expect(getFeaturedProducts(2)).toHaveLength(2);
  });

  it("are found by slug, and unknown slugs return undefined", () => {
    expect(getProduct("halad-special")?.name).toBe("Halad Special");
    expect(getProduct("no-such-product")).toBeUndefined();
  });

  it("list exactly the application methods that at least one product uses", () => {
    const inUse = getMethodsInUse();
    for (const method of APPLICATION_METHODS) {
      const used = getProductsByMethod(method).length > 0;
      expect(inUse.includes(method)).toBe(used);
    }
  });

  it("filter by application method", () => {
    const method: ApplicationMethod = "fertigation";
    const matches = getProductsByMethod(method);
    expect(matches.map((p) => p.slug)).toContain("halad-special");
    expect(matches.every((p) => p.methods.includes(method))).toBe(true);
  });
});

describe("results", () => {
  it("filter by crop", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    const cotton = getResults({ crop: "cotton" });
    expect(cotton.length).toBeGreaterThan(0);
    expect(cotton.every((r) => r.crop === "cotton")).toBe(true);
  });

  it("filter by product", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    const forRustom = getResultsForProduct("rustom");
    expect(forRustom.length).toBeGreaterThan(0);
    expect(forRustom.every((r) => r.products.includes("rustom"))).toBe(true);
  });

  it("combine crop and product filters", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    expect(getResults({ crop: "cotton", product: "rustom" })).toEqual([]);
  });

  it("hide samples in production", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    expect(getResults()).toEqual([]);
  });
});

describe("stories", () => {
  it("can be limited to homepage stories", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    const home = getStories({ home: true });
    expect(home.length).toBeGreaterThan(0);
    expect(home.every((s) => s.onHome)).toBe(true);
  });

  it("can be limited to one product", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    const sanjivani = getStories({ product: "sanjivani-n" });
    expect(sanjivani.length).toBeGreaterThan(0);
    expect(sanjivani.every((s) => s.products.includes("sanjivani-n"))).toBe(true);
  });
});

describe("site contacts", () => {
  it("stay hidden in production until the client verifies them", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    expect(getSite().contacts).toBeNull();
  });

  it("show masked placeholders on review while unverified", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    expect(getSite().contacts?.phone).toMatch(/X{5}/);
  });
});

describe("contact links", () => {
  it("call a real number and never a masked placeholder", () => {
    expect(telHref("+91 98765 43210")).toBe("tel:+919876543210");
    expect(telHref("+91 XXXXX XXXXX")).toBeNull();
    expect(telHref(undefined)).toBeNull();
  });

  it("write to a real address and never a placeholder", () => {
    expect(mailHref("info@oceania.co.in")).toBe("mailto:info@oceania.co.in");
    expect(mailHref("Email to be confirmed")).toBeNull();
  });
});

describe("place and product lines", () => {
  it("name a place by village and district, or in full, without repeating a name", () => {
    const place = { village: "Sonkhed", taluka: "Kalamnuri", district: "Hingoli" };
    expect(placeName(place)).toBe("Sonkhed, Hingoli");
    expect(placeName(place, "full")).toBe("Sonkhed, Kalamnuri, Hingoli");
    expect(placeName({ village: "Bori", taluka: "Hingoli", district: "Hingoli" }, "full")).toBe("Bori, Hingoli");
  });

  it("list products by name in plain English", () => {
    expect(productNames(["waves"])).toBe("WAVES");
    expect(productNames(["bingorhiza", "sanjivani-n"])).toBe("BINGOrhiza and Sanjivani N");
    expect(productNames(["rustom", "jadugar", "micron"])).toBe("RUSTOM, JADUGAR and MICRON");
  });
});
