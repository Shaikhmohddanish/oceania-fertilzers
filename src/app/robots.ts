import type { MetadataRoute } from "next";
import { SITE_URL, siteEnv, siteUrlMissing } from "@/lib/env";

/**
 * Crawlers are welcome on the live build only; review and development builds
 * turn them all away. Every production build renders this file, so it is
 * where a live build without SITE_URL stops, before it ships canonicals,
 * a sitemap and share images that all point at localhost.
 */
export default function robots(): MetadataRoute.Robots {
  if (siteEnv() !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  if (siteUrlMissing()) {
    throw new Error("SITE_URL is not set. A production build needs the public origin, e.g. SITE_URL=https://www.oceaniafertilizers.com npm run build");
  }
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
