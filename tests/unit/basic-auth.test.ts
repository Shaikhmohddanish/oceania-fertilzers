import { describe, expect, it } from "vitest";
import { isAuthorized } from "@/lib/basic-auth";

const expected = { user: "reviewer", password: "s3cret" };

describe("isAuthorized", () => {
  it("accepts the configured user and password", () => {
    expect(isAuthorized("Basic cmV2aWV3ZXI6czNjcmV0", expected)).toBe(true);
  });

  it("rejects a wrong password", () => {
    expect(isAuthorized("Basic cmV2aWV3ZXI6d3Jvbmc=", expected)).toBe(false);
  });

  it("rejects a wrong user", () => {
    expect(isAuthorized("Basic aW50cnVkZXI6czNjcmV0", expected)).toBe(false);
  });

  it("splits only at the first colon, so passwords may contain colons", () => {
    expect(isAuthorized("Basic cmV2aWV3ZXI6cGE6c3M6d29yZA==", { user: "reviewer", password: "pa:ss:word" })).toBe(true);
  });

  it.each([
    ["a missing header", null],
    ["another scheme", "Bearer cmV2aWV3ZXI6czNjcmV0"],
    ["credentials without a colon", "Basic bm8tY29sb24taGVyZQ=="],
    ["an empty value", "Basic "],
  ])("rejects %s", (_label, header) => {
    expect(isAuthorized(header, expected)).toBe(false);
  });

  it("fails closed when review credentials are not configured", () => {
    expect(isAuthorized("Basic cmV2aWV3ZXI6czNjcmV0", { user: undefined, password: undefined })).toBe(false);
    expect(isAuthorized("Basic cmV2aWV3ZXI6czNjcmV0", { user: "reviewer", password: "" })).toBe(false);
  });
});
