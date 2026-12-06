import { afterEach, describe, expect, it, vi } from "vitest";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

afterEach(() => {
  vi.unstubAllEnvs();
});

const copy = { title: "Products", description: "Inputs that have a purpose." };

describe("absoluteUrl", () => {
  it("joins the site origin and a path", () => {
    expect(absoluteUrl("/products/halad-special")).toBe("https://oceania.test/products/halad-special");
  });

  it("maps the home path to the origin with a trailing slash", () => {
    expect(absoluteUrl("/")).toBe("https://oceania.test/");
  });
});

describe("buildMetadata", () => {
  it("sets an absolute canonical for the page", () => {
    const meta = buildMetadata({ path: "/products", ...copy });
    expect(meta.alternates?.canonical).toBe("https://oceania.test/products");
  });

  it("uses the origin as the home canonical", () => {
    const meta = buildMetadata({ path: "/", ...copy });
    expect(meta.alternates?.canonical).toBe("https://oceania.test/");
  });

  it("marks pages noindex outside production", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    const meta = buildMetadata({ path: "/products", ...copy });
    expect(meta.robots).toMatchObject({ index: false, follow: false });
  });

  it("allows indexing in production", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    const meta = buildMetadata({ path: "/products", ...copy });
    expect(meta.robots).toMatchObject({ index: true, follow: true });
  });

  it("passes title and description through and sets English Open Graph fields", () => {
    const meta = buildMetadata({ path: "/about", ...copy });
    expect(meta.title).toBe("Products");
    expect(meta.description).toBe("Inputs that have a purpose.");
    expect(meta.openGraph).toMatchObject({
      type: "website",
      locale: "en_IN",
      url: "https://oceania.test/about",
      title: "Products",
      description: "Inputs that have a purpose.",
      siteName: "Oceania Fertilizers",
    });
  });

  it("marks articles with the article Open Graph type", () => {
    const meta = buildMetadata({ path: "/blog/soil-health", type: "article", ...copy });
    expect(meta.openGraph).toMatchObject({ type: "article" });
  });

  it("points every page at a large share image: its own when it has one, the site's otherwise", () => {
    const own = buildMetadata({ path: "/products/waves", image: "/products/waves/opengraph-image", ...copy });
    const site = buildMetadata({ path: "/about", ...copy });
    expect(own.openGraph).toMatchObject({ images: [{ url: "https://oceania.test/products/waves/opengraph-image", width: 1200, height: 630 }] });
    expect(own.twitter).toMatchObject({ card: "summary_large_image", images: ["https://oceania.test/products/waves/opengraph-image"] });
    expect(site.openGraph).toMatchObject({ images: [{ url: "https://oceania.test/opengraph-image" }] });
    expect(site.twitter).toMatchObject({ card: "summary_large_image" });
  });
});
