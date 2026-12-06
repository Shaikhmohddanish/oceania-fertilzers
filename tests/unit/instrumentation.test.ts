import { afterEach, expect, it, vi } from "vitest";
import { register } from "@/instrumentation";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it("stops the Node server when the runtime SITE_ENV differs from the build", async () => {
  vi.stubEnv("NEXT_RUNTIME", "nodejs");
  vi.stubEnv("BUILD_SITE_ENV", "review");
  vi.stubEnv("SITE_ENV", "production");
  // process.exit is the side effect under test; it must not end the test runner.
  const exit = vi.spyOn(process, "exit").mockImplementation((() => undefined) as never);
  const error = vi.spyOn(console, "error").mockImplementation(() => {});

  await register();

  expect(exit).toHaveBeenCalledWith(1);
  expect(error).toHaveBeenCalledWith(expect.stringContaining("SITE_ENV mismatch"));
});

it("lets the Node server start when the runtime SITE_ENV matches the build", async () => {
  vi.stubEnv("NEXT_RUNTIME", "nodejs");
  vi.stubEnv("BUILD_SITE_ENV", "review");
  vi.stubEnv("SITE_ENV", "review");
  const exit = vi.spyOn(process, "exit").mockImplementation((() => undefined) as never);

  await register();

  expect(exit).not.toHaveBeenCalled();
});

it("leaves the Edge runtime alone, where process.exit does not exist", async () => {
  vi.stubEnv("NEXT_RUNTIME", "edge");
  vi.stubEnv("BUILD_SITE_ENV", "review");
  vi.stubEnv("SITE_ENV", "production");
  const exit = vi.spyOn(process, "exit").mockImplementation((() => undefined) as never);

  await register();

  expect(exit).not.toHaveBeenCalled();
});
