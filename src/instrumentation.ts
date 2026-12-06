/**
 * Runs once per server start, in every runtime. The SITE_ENV guard needs
 * process.exit, which only Node has, so it is imported for Node alone.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { enforceSiteEnv } = await import("./instrumentation-node");
    enforceSiteEnv();
  }
}
