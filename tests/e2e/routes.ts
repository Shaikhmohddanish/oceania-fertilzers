import { BLOG_CATEGORIES_IN_USE, BLOG_SLUGS, METHODS_IN_USE, PRODUCT_SLUGS } from "../../src/lib/known-routes";

/** Every indexable page on the site. */
export const ROUTES = [
  "/",
  "/products",
  ...METHODS_IN_USE.map((method) => `/products/method/${method}`),
  ...PRODUCT_SLUGS.map((slug) => `/products/${slug}`),
  "/testimonials",
  "/gallery",
  "/about",
  "/contact",
  "/blog",
  ...BLOG_CATEGORIES_IN_USE.map((category) => `/blog/category/${category}`),
  ...BLOG_SLUGS.map((slug) => `/blog/${slug}`),
  "/faq",
  "/privacy",
];
