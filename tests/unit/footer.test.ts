import { describe, expect, it } from "vitest";
import { footerLinks, socialLinks } from "@/components/chrome/footer-links";
import type { SiteSettings } from "@/content/types";

const site: SiteSettings = { name: "Oceania Fertilizers", tagline: "Premium agri input solutions", contacts: null, social: {} };
const column = (columns: ReturnType<typeof footerLinks>, title: string) => columns.find((c) => c.title === title)?.links ?? [];

describe("footerLinks", () => {
  const columns = footerLinks({ methodsInUse: ["fertigation"], blogCategoriesInUse: [], blogPosts: ["sustainable-farming"], site });

  it("keeps the skeleton's four columns in order", () => {
    expect(columns.map((c) => c.title)).toEqual(["Company", "Products", "Partners", "Resources"]);
  });

  it("maps the company column to the about page, its sections and contact", () => {
    expect(column(columns, "Company")).toEqual([
      { label: "About us", href: "/about" },
      { label: "Vision & mission", href: "/about#mission" },
      { label: "Why Oceania", href: "/about#story" },
      { label: "Sustainability", href: "/blog/sustainable-farming" },
      { label: "Contact us", href: "/contact" },
    ]);
  });

  it("links application methods in use to their page and the rest to all products", () => {
    expect(column(columns, "Products")).toEqual([
      { label: "All products", href: "/products" },
      { label: "Soil application", href: "/products" },
      { label: "Foliar", href: "/products" },
      { label: "Fertigation", href: "/products/method/fertigation" },
      { label: "Seed treatment", href: "/products" },
    ]);
  });

  it("sends partners to the contact form with their role chosen, and has no partner login", () => {
    expect(column(columns, "Partners")).toEqual([
      { label: "Become a partner", href: "/contact?role=distributor" },
      { label: "Training", href: "/contact?role=agent" },
      { label: "Support", href: "/contact" },
    ]);
    expect(columns.flatMap((c) => c.links).some((l) => /login|downloads/i.test(l.label))).toBe(false);
  });

  it("points Sustainability at its guide, or at the blog while that guide is unpublished", () => {
    expect(column(columns, "Company").find((l) => l.label === "Sustainability")?.href).toBe("/blog/sustainable-farming");
    const unpublished = footerLinks({ methodsInUse: [], blogCategoriesInUse: [], blogPosts: [], site });
    expect(column(unpublished, "Company").find((l) => l.label === "Sustainability")?.href).toBe("/blog");
  });

  it("points crop guides at the blog until that category has posts", () => {
    expect(column(columns, "Resources")).toEqual([
      { label: "Crop guides", href: "/blog" },
      { label: "Blogs", href: "/blog" },
      { label: "Product catalogue", href: "/products" },
      { label: "FAQs", href: "/faq" },
    ]);
  });

  it("uses the crop guides category and the catalogue PDF once they exist", () => {
    const later = footerLinks({
      methodsInUse: [],
      blogCategoriesInUse: ["crop-guides"],
      blogPosts: [],
      site: { ...site, catalogueUrl: "/files/oceania-catalogue.pdf" },
    });
    expect(column(later, "Resources")).toEqual([
      { label: "Crop guides", href: "/blog/category/crop-guides" },
      { label: "Blogs", href: "/blog" },
      { label: "Product catalogue", href: "/files/oceania-catalogue.pdf" },
      { label: "FAQs", href: "/faq" },
    ]);
  });
});

describe("socialLinks", () => {
  it("is empty until the client gives any profile", () => {
    expect(socialLinks(site)).toEqual([]);
  });

  it("lists only the configured profiles, in a fixed order", () => {
    expect(
      socialLinks({ ...site, social: { instagram: "https://instagram.com/oceania", whatsapp: "https://wa.me/910000000000" } }),
    ).toEqual([
      { label: "WhatsApp", href: "https://wa.me/910000000000" },
      { label: "Instagram", href: "https://instagram.com/oceania" },
    ]);
  });
});
