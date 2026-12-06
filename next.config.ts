import path from "node:path";
import type { NextConfig } from "next";

const buildSiteEnv = process.env.SITE_ENV ?? "production";

// Mirrors showSamples() in src/lib/env.ts. When samples are hidden the sample
// module is swapped for an empty one, so its data and images never enter the
// build output at all (not merely unrendered).
const samplesVisible = buildSiteEnv === "development" || buildSiteEnv === "review";
const EMPTY_SAMPLES = "./src/content-samples/empty.ts";

const nextConfig: NextConfig = {
  // A self-contained server in .next/standalone, for the Docker image (web/Dockerfile).
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  // web/ is the project root; the repo root also has the old WordPress lockfile.
  outputFileTracingRoot: __dirname,
  // Let phones on the same Wi-Fi load the dev server's scripts (dev only; private address ranges).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    // 60 for the hero photographs, under their scrim; 75 (the default) everywhere else.
    qualities: [60, 75],
    // Video stills are fetched by our server, so a visitor's browser contacts YouTube only after a click.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  // Baked at build time: the runtime cannot change which environment a build serves.
  env: {
    BUILD_SITE_ENV: buildSiteEnv,
    // Empty when unset: development falls back to localhost, a production build stops (src/app/robots.ts).
    BUILD_SITE_URL: process.env.SITE_URL ?? "",
  },
  turbopack: {
    root: __dirname,
    resolveAlias: samplesVisible ? {} : { "@/content-samples": EMPTY_SAMPLES },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack(config) {
    if (!samplesVisible) {
      config.resolve.alias = { ...config.resolve.alias, "@/content-samples": path.resolve(EMPTY_SAMPLES) };
    }
    return config;
  },
};

export default nextConfig;
