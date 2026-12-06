import type { Metadata } from "next";
import { SITE_URL, siteEnv } from "@/lib/env";

export type MetadataInput = {
  path: string;
  title: string;
  description: string;
  /** The page's share image route; pages without their own use the site's. */
  image?: string;
  type?: "website" | "article";
};

const SHARE_IMAGE = { width: 1200, height: 630, type: "image/png" };

/** Absolute URL for a site path; the home path keeps its trailing slash. */
export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

// Named outright: a page's own openGraph replaces the one it would inherit
// from the file-based image, so every page points at its share image itself.
export function buildMetadata(input: MetadataInput): Metadata {
  const canonical = absoluteUrl(input.path);
  const indexable = siteEnv() === "production";
  const image = { url: absoluteUrl(input.image ?? "/opengraph-image"), alt: input.title, ...SHARE_IMAGE };

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    openGraph: {
      type: input.type ?? "website",
      siteName: "Oceania Fertilizers",
      locale: "en_IN",
      url: canonical,
      title: input.title,
      description: input.description,
      images: [image],
    },
    twitter: {
      // Every page has a large share image (src/app/opengraph-image.tsx and its overrides).
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image.url],
    },
    robots: { index: indexable, follow: indexable },
  };
}
