import { describe, expect, it } from "vitest";
import type { SiteSettings, Story } from "@/content/types";
import { blogPostingLd, breadcrumbLd, faqPageLd, itemListLd, organizationLd, productLd, videosLd, websiteLd } from "@/lib/jsonld";

const halad = {
  slug: "halad-special",
  name: "Halad Special",
  category: "biostimulant" as const,
  summary: "A biostimulant for crop growth.",
  description: ["Halad Special is an advanced biostimulant."],
  packaging: "5 litre can",
  methods: [],
  images: [],
  featured: true,
  order: 1,
};

describe("productLd", () => {
  it("describes a product by name, brand, category and page, with absolute URLs", () => {
    const ld = productLd(halad, "https://oceania.test/products/og/halad.jpg");
    expect(ld).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Halad Special",
      description: "A biostimulant for crop growth.",
      brand: { "@type": "Brand", name: "Oceania Fertilizers" },
      category: "Biostimulant",
      url: "https://oceania.test/products/halad-special",
      image: ["https://oceania.test/products/og/halad.jpg"],
    });
  });

  it("claims no offers, ratings or reviews", () => {
    const ld = productLd(halad);
    for (const key of ["offers", "aggregateRating", "review"]) expect(ld).not.toHaveProperty(key);
  });
});

describe("breadcrumbLd", () => {
  it("numbers each step and makes every link absolute", () => {
    expect(breadcrumbLd([{ name: "Home", href: "/" }, { name: "Products", href: "/products" }])).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://oceania.test/" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://oceania.test/products" },
      ],
    });
  });
});

describe("itemListLd", () => {
  it("lists items in order with absolute URLs", () => {
    const ld = itemListLd([{ name: "Halad Special", href: "/products/halad-special" }]);
    expect(ld.itemListElement).toEqual([{ "@type": "ListItem", position: 1, name: "Halad Special", url: "https://oceania.test/products/halad-special" }]);
  });
});

describe("blogPostingLd", () => {
  it("describes the post with its dates, the organisation as author and publisher, and absolute URLs", () => {
    const ld = blogPostingLd(
      { slug: "soil-health", title: "Soil health", description: "Why soil health decides your yield.", date: "2026-11-10", author: "Oceania Fertilizers" },
      "/_next/static/media/cover.jpg",
    );
    expect(ld).toMatchObject({
      "@type": "BlogPosting",
      headline: "Soil health",
      datePublished: "2026-11-10",
      dateModified: "2026-11-10",
      author: { "@type": "Organization", name: "Oceania Fertilizers" },
      publisher: { "@type": "Organization", name: "Oceania Fertilizers" },
    });
    expect(ld.mainEntityOfPage).toMatch(/^https?:\/\/.+\/blog\/soil-health$/);
    expect(ld.image).toMatch(/^https?:\/\/.+\/_next\/static\/media\/cover\.jpg$/);
  });
});

describe("faqPageLd", () => {
  it("lists each question with its answer", () => {
    expect(faqPageLd([{ question: "Where can I buy?", answer: "Through our agents." }])).toEqual({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [{ "@type": "Question", name: "Where can I buy?", acceptedAnswer: { "@type": "Answer", text: "Through our agents." } }],
    });
  });
});

const siteWith = (fields: Partial<SiteSettings> = {}): SiteSettings => ({ name: "Oceania Fertilizers", tagline: "Premium agri input solutions", contacts: null, social: {}, ...fields });

describe("organizationLd", () => {
  it("names the company and its site, with no contact or profiles until they are verified", () => {
    const ld = organizationLd(siteWith());
    expect(ld).toMatchObject({ "@type": "Organization", name: "Oceania Fertilizers" });
    expect(ld.url).toMatch(/^https?:\/\/.+\/$/);
    expect(ld).not.toHaveProperty("contactPoint");
    expect(ld).not.toHaveProperty("sameAs");
  });

  it("adds the profiles the client gives and a phone only when it is real", () => {
    const masked = organizationLd(siteWith({ contacts: { address: "x", phone: "+91 XXXXX XXXXX", email: "x", support: [] } }));
    expect(masked).not.toHaveProperty("contactPoint");
    const real = organizationLd(
      siteWith({ social: { facebook: "https://facebook.com/oceania" }, contacts: { address: "Hingoli", phone: "+91 98765 43210", email: "info@oceania.co.in", support: [] } }),
    );
    expect(real.sameAs).toEqual(["https://facebook.com/oceania"]);
    expect(real.contactPoint).toEqual({ "@type": "ContactPoint", telephone: "+919876543210", email: "info@oceania.co.in", contactType: "customer support", areaServed: "IN" });
  });
});

describe("websiteLd", () => {
  it("names the site at its home address", () => {
    expect(websiteLd()).toMatchObject({ "@type": "WebSite", name: "Oceania Fertilizers" });
  });
});

describe("videosLd", () => {
  const story = (fields: Partial<Story>): Story => ({
    id: "s1",
    youtubeId: null,
    title: "Turmeric in Hingoli",
    quote: "The crop stayed healthy through the dry spell.",
    farmerName: "Ramesh Jadhav",
    place: "Hingoli",
    crop: "turmeric",
    products: ["halad-special"],
    duration: "PT0M38S",
    uploadDate: "2026-11-02",
    onHome: true,
    ...fields,
  });

  it("describes only the stories that have a YouTube video", () => {
    const lds = videosLd([story({ id: "a" }), story({ id: "b", youtubeId: "dQw4w9WgXcQ" })]);
    expect(lds).toHaveLength(1);
    expect(lds[0]).toMatchObject({
      "@type": "VideoObject",
      name: "Turmeric in Hingoli",
      description: "The crop stayed healthy through the dry spell.",
      uploadDate: "2026-11-02",
      duration: "PT0M38S",
      thumbnailUrl: expect.stringContaining("dQw4w9WgXcQ"),
      embedUrl: expect.stringMatching(/^https:\/\/www\.youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/),
    });
  });
});
