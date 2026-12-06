// Every value the site's dynamic routes accept, as plain strings the proxy can
// read without loading the content (and its images). With Cache Components a
// page reached with an unknown value streams a 200 before it can say "not
// found", so the proxy answers those paths with a true 404 instead. The
// known-routes test keeps these lists in step with the content: adding a
// product or a post means adding its slug here.
export const PRODUCT_SLUGS = ["halad-special", "waves", "bingorhiza", "sanjivani-n", "jadugar", "rustom", "nutrisac", "micron"] as const;
export const METHODS_IN_USE = ["soil-application", "fertigation"] as const;
export const BLOG_SLUGS = ["soil-health", "water-management", "choosing-the-right-input", "crop-rotation", "sustainable-farming"] as const;
export const BLOG_CATEGORIES_IN_USE = ["practices"] as const;

const PRODUCTS = new Set<string>(PRODUCT_SLUGS);
const METHODS = new Set<string>(METHODS_IN_USE);
const POSTS = new Set<string>(BLOG_SLUGS);
const BLOG_CATEGORIES = new Set<string>(BLOG_CATEGORIES_IN_USE);

// A page's share image lives beside it: /products/{slug}/opengraph-image.
const IMAGE_ROUTES = new Set(["opengraph-image", "twitter-image"]);

/** True for a path under a dynamic route whose value the site does not have. */
export function isUnknownDynamicPath(pathname: string): boolean {
  let parts = pathname.split("/").filter(Boolean);
  if (parts.length > 2 && IMAGE_ROUTES.has(parts[parts.length - 1])) parts = parts.slice(0, -1);
  if (parts.length < 2) return false;
  if (parts[0] === "products") {
    if (parts[1] === "method") return parts.length !== 3 || !METHODS.has(parts[2]);
    return parts.length !== 2 || !PRODUCTS.has(parts[1]);
  }
  if (parts[0] === "blog") {
    if (parts[1] === "category") return parts.length !== 3 || !BLOG_CATEGORIES.has(parts[2]);
    return parts.length !== 2 || !POSTS.has(parts[1]);
  }
  return false;
}
