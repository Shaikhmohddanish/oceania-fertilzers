import { afterEach, describe, expect, it, vi } from "vitest";
import { assertRuntimeEnv, showSamples, siteEnv } from "@/lib/env";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("siteEnv", () => {
  it.each([
    [undefined, "production"],
    ["", "production"],
    ["staging", "production"],
    ["foo", "production"],
    ["production", "production"],
    ["review", "review"],
    ["development", "development"],
  ] as const)("BUILD_SITE_ENV=%s resolves to %s", (value, expected) => {
    vi.stubEnv("BUILD_SITE_ENV", value);
    expect(siteEnv()).toBe(expected);
  });

  it("ignores the runtime SITE_ENV and reads only the baked value", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    vi.stubEnv("SITE_ENV", "review");
    expect(siteEnv()).toBe("production");
  });
});

describe("showSamples", () => {
  it.each([
    ["development", true],
    ["review", true],
    ["production", false],
  ] as const)("is %s → %s", (env, expected) => {
    expect(showSamples(env)).toBe(expected);
  });

  it("defaults to the baked environment", () => {
    vi.stubEnv("BUILD_SITE_ENV", "review");
    expect(showSamples()).toBe(true);
    vi.stubEnv("BUILD_SITE_ENV", undefined);
    expect(showSamples()).toBe(false);
  });
});

describe("assertRuntimeEnv", () => {
  it("throws when a review build is started as production", () => {
    expect(() => assertRuntimeEnv({ baked: "review", runtime: "production" })).toThrow(/SITE_ENV/);
  });

  it("throws when a production build is started as review", () => {
    expect(() => assertRuntimeEnv({ baked: "production", runtime: "review" })).toThrow(/SITE_ENV/);
  });

  it.each([
    ["review", undefined],
    ["review", ""],
    ["review", "review"],
    ["production", "production"],
  ] as const)("accepts baked=%s with runtime=%s", (baked, runtime) => {
    expect(() => assertRuntimeEnv({ baked, runtime })).not.toThrow();
  });
});
