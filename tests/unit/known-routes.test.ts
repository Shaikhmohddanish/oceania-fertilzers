import { describe, expect, it } from "vitest";
import { categoriesInUse, getPosts } from "@/lib/blog";
import { getMethodsInUse, getProducts } from "@/lib/content";
import { BLOG_CATEGORIES_IN_USE, BLOG_SLUGS, isUnknownDynamicPath, METHODS_IN_USE, PRODUCT_SLUGS } from "@/lib/known-routes";

describe("known routes", () => {
  it("list every product, so a new product needs its slug added here", () => {
    expect([...PRODUCT_SLUGS].sort()).toEqual(getProducts().map((product) => product.slug).sort());
  });

  it("list exactly the application methods some product uses", () => {
    expect([...METHODS_IN_USE].sort()).toEqual([...getMethodsInUse()].sort());
  });

  it("list every published post and every blog category in use, so a new post needs its slug added here", () => {
    expect([...BLOG_SLUGS].sort()).toEqual(getPosts().map((post) => post.slug).sort());
    expect([...BLOG_CATEGORIES_IN_USE].sort()).toEqual([...categoriesInUse()].sort());
  });

  it.each(["/blog/no-such-post", "/blog/category/crop-guides", "/blog/category/anything", "/blog/soil-health/extra"])("treats %s as unknown", (path) => {
    expect(isUnknownDynamicPath(path)).toBe(true);
  });

  it.each(["/products/halad-special/opengraph-image", "/blog/soil-health/opengraph-image", "/opengraph-image"])("lets the share image %s through", (path) => {
    expect(isUnknownDynamicPath(path)).toBe(false);
  });

  it.each(["/products/no-such-product/opengraph-image", "/blog/no-such-post/opengraph-image"])("treats the share image of an unknown page, %s, as unknown", (path) => {
    expect(isUnknownDynamicPath(path)).toBe(true);
  });

  it.each(["/blog", "/blog/soil-health", "/blog/category/practices", "/faq", "/privacy"])("lets %s through", (path) => {
    expect(isUnknownDynamicPath(path)).toBe(false);
  });

  it.each(["/products/method/foliar", "/products/method/anything", "/products/not-a-product", "/products/halad-special/extra"])(
    "treats %s as unknown",
    (path) => {
      expect(isUnknownDynamicPath(path)).toBe(true);
    },
  );

  it.each(["/products", "/products/halad-special", "/products/method/fertigation", "/about", "/", "/contact"])("lets %s through", (path) => {
    expect(isUnknownDynamicPath(path)).toBe(false);
  });
});
