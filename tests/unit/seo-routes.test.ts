import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { getPosts } from "@/lib/blog";
import { getMethodsInUse, getProducts } from "@/lib/content";
import { SITE_URL } from "@/lib/env";

afterEach(() => {
  vi.unstubAllEnvs();
});

const STATIC = ["/", "/products", "/testimonials", "/gallery", "/about", "/contact", "/blog", "/faq", "/privacy"];

describe("sitemap", () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);
  const url = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

  it("lists every static page", () => {
    for (const path of STATIC) expect(urls).toContain(url(path));
  });

  it("lists every product and every application method in use", () => {
    for (const product of getProducts()) expect(urls).toContain(url(`/products/${product.slug}`));
    for (const method of getMethodsInUse()) expect(urls).toContain(url(`/products/method/${method}`));
    expect(urls).not.toContain(url("/products/method/foliar"));
  });

  it("lists every post with the date it last changed, and the categories in use", () => {
    for (const post of getPosts()) {
      const entry = entries.find((e) => e.url === url(`/blog/${post.slug}`));
      expect(entry?.lastModified).toBe(post.updated ?? post.date);
    }
    expect(urls).toContain(url("/blog/category/practices"));
  });

  it("claims no dates for pages without one", () => {
    expect(entries.find((e) => e.url === url("/about"))?.lastModified).toBeUndefined();
  });

  it("never lists the styleguide", () => {
    expect(urls.some((u) => u.includes("styleguide"))).toBe(false);
  });
});

describe("robots", () => {
  it("shuts every crawler out of a review build", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });

  it("lets crawlers into the live build and points them at the sitemap", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    vi.stubEnv("BUILD_SITE_URL", "https://www.oceaniafertilizers.com");
    expect(robots()).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` });
  });

  it("stops a live build that has no SITE_URL, which would point every canonical at localhost", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    vi.stubEnv("BUILD_SITE_URL", "");
    expect(() => robots()).toThrow(/SITE_URL/);
  });
});
