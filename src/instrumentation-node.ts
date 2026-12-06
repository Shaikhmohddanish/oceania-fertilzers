import { assertRuntimeEnv, siteEnv } from "@/lib/env";

/**
 * A build served under a different SITE_ENV (e.g. a review build started as
 * production) must not serve at all, so the process exits instead of
 * answering every request with an error.
 */
export function enforceSiteEnv() {
  try {
    assertRuntimeEnv({ baked: siteEnv(), runtime: process.env.SITE_ENV });
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
