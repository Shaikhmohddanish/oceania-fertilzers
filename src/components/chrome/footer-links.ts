import type { ApplicationMethod, SiteSettings, SocialNetwork } from "@/content/types";
import { APPLICATION_METHODS, METHOD_LABELS } from "@/lib/content";

export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; links: FooterLink[] };

const METHODS = APPLICATION_METHODS.map((method) => [method, METHOD_LABELS[method]] as const);

const NETWORKS: [SocialNetwork, string][] = [
  ["whatsapp", "WhatsApp"],
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["linkedin", "LinkedIn"],
  ["youtube", "YouTube"],
];

/**
 * The skeleton's footer columns. Destinations that have no page yet point
 * at the nearest page that exists, so no link lands on an empty page.
 */
export function footerLinks({
  methodsInUse,
  blogCategoriesInUse,
  blogPosts,
  site,
}: {
  methodsInUse: ApplicationMethod[];
  blogCategoriesInUse: string[];
  /** Slugs of the published posts. */
  blogPosts: string[];
  site: SiteSettings;
}): FooterColumn[] {
  return [
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Vision & mission", href: "/about#mission" },
        { label: "Why Oceania", href: "/about#story" },
        { label: "Sustainability", href: blogPosts.includes("sustainable-farming") ? "/blog/sustainable-farming" : "/blog" },
        { label: "Contact us", href: "/contact" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "All products", href: "/products" },
        ...METHODS.map(([method, label]) => ({
          label,
          href: methodsInUse.includes(method) ? `/products/method/${method}` : "/products",
        })),
      ],
    },
    {
      title: "Partners",
      links: [
        { label: "Become a partner", href: "/contact?role=distributor" },
        { label: "Training", href: "/contact?role=agent" },
        { label: "Support", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Crop guides", href: blogCategoriesInUse.includes("crop-guides") ? "/blog/category/crop-guides" : "/blog" },
        { label: "Blogs", href: "/blog" },
        { label: "Product catalogue", href: site.catalogueUrl ?? "/products" },
        { label: "FAQs", href: "/faq" },
      ],
    },
  ];
}

/** Social profiles the client has given, in a fixed order; none until verified. */
export function socialLinks(site: SiteSettings): FooterLink[] {
  return NETWORKS.flatMap(([network, label]) => {
    const href = site.social[network];
    return href ? [{ label, href }] : [];
  });
}
