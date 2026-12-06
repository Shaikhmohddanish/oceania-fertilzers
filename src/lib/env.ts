export type SiteEnv = "development" | "review" | "production";

function parseSiteEnv(value: string | undefined): SiteEnv {
  return value === "development" || value === "review" ? value : "production";
}

/**
 * The environment this build was made for. `next.config.ts` inlines SITE_ENV
 * as BUILD_SITE_ENV at build time, so the sample-content alias, the proxy,
 * robots and metadata always agree, and a runtime SITE_ENV can never flip a
 * review build into production. Unset or unknown values mean production.
 */
export function siteEnv(): SiteEnv {
  return parseSiteEnv(process.env.BUILD_SITE_ENV);
}

/** Skeleton placeholder content is visible only on development and review builds. */
export function showSamples(env: SiteEnv = siteEnv()): boolean {
  return env === "development" || env === "review";
}

/** Refuse to serve a build under a different SITE_ENV than it was built with. */
export function assertRuntimeEnv({ baked, runtime }: { baked: SiteEnv; runtime?: string }): void {
  if (!runtime) return;
  if (parseSiteEnv(runtime) !== baked) {
    throw new Error(
      `SITE_ENV mismatch: this build was made for "${baked}" but the server was started with SITE_ENV="${runtime}". Rebuild with SITE_ENV=${runtime}.`,
    );
  }
}

/** Absolute origin used for canonicals, hreflang, sitemaps and Open Graph. */
export const SITE_URL = (process.env.BUILD_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** True when the build was given no SITE_URL, so SITE_URL above is only the localhost fallback. */
export function siteUrlMissing(): boolean {
  return !process.env.BUILD_SITE_URL;
}
