export type NavProduct = { slug: string; name: string; category: string };

/** The skeleton header's links after Products (Login dropped). "Learn" is the guides and farmer
 * videos at /blog, named for the client's "Learn farming together". */
export const MAIN_NAV = [
  { label: "Farmer's testimonials", href: "/testimonials" },
  { label: "Gallery", href: "/gallery" },
  { label: "About us", href: "/about" },
  { label: "Learn", href: "/blog" },
] as const;

export function isCurrent(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
