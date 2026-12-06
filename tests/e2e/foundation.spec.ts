import { expect, test } from "@playwright/test";

test("the home page renders in English", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the review site rejects requests without credentials", async ({ baseURL }) => {
  // Plain fetch: Playwright request contexts inherit the config's httpCredentials.
  const response = await fetch(new URL("/", baseURL), { redirect: "manual" });
  expect(response.status).toBe(401);
  expect(response.headers.get("www-authenticate")).toMatch(/^Basic /);
});

test("the review site rejects wrong credentials", async ({ playwright, baseURL }) => {
  const intruder = await playwright.request.newContext({
    baseURL,
    httpCredentials: { username: "reviewer", password: "wrong" },
  });
  const response = await intruder.get("/");
  expect(response.status()).toBe(401);
  await intruder.dispose();
});

test("review responses ask search engines not to index", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toContain("noindex");
});
