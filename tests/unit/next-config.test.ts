import { afterEach, describe, expect, it, vi } from "vitest";

/** next.config.ts as a build would load it, under the given environment. */
async function loadConfig(env: Record<string, string | undefined>) {
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
  vi.resetModules();
  return (await import("../../next.config")).default;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("the site's public origin, baked into the build", () => {
  it("is SITE_URL whenever it is set", async () => {
    const config = await loadConfig({ SITE_URL: "https://www.oceaniafertilizers.com", VERCEL_PROJECT_PRODUCTION_URL: "oceania-fertilzers.vercel.app" });
    expect(config.env?.BUILD_SITE_URL).toBe("https://www.oceaniafertilizers.com");
  });

  // Vercel sets its project's production domain (the custom domain once there is one) at build time.
  it("falls back to the Vercel project's production domain on Vercel", async () => {
    const config = await loadConfig({ SITE_URL: undefined, VERCEL_PROJECT_PRODUCTION_URL: "oceania-fertilzers.vercel.app" });
    expect(config.env?.BUILD_SITE_URL).toBe("https://oceania-fertilzers.vercel.app");
  });

  it("stays empty anywhere else, so a production build without SITE_URL still stops", async () => {
    const config = await loadConfig({ SITE_URL: undefined, VERCEL_PROJECT_PRODUCTION_URL: undefined });
    expect(config.env?.BUILD_SITE_URL).toBe("");
  });
});
