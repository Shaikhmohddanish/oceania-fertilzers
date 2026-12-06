import type { MetadataRoute } from "next";
import { categoriesInUse, getPosts } from "@/lib/blog";
import { getMethodsInUse, getProducts } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

const STATIC = ["/", "/products", "/testimonials", "/gallery", "/about", "/contact", "/blog", "/faq", "/privacy"];

/** Every indexable page. Only posts carry a date: nothing else claims one it does not have. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified?: string) => ({ url: absoluteUrl(path), ...(lastModified ? { lastModified } : {}) });
  return [
    ...STATIC.map((path) => page(path)),
    ...getMethodsInUse().map((method) => page(`/products/method/${method}`)),
    ...getProducts().map((product) => page(`/products/${product.slug}`)),
    ...categoriesInUse().map((category) => page(`/blog/category/${category}`)),
    ...getPosts().map((post) => page(`/blog/${post.slug}`, post.updated ?? post.date)),
  ];
}
