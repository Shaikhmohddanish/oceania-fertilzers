import { expect, test } from "@playwright/test";

test("the live build lets crawlers in and points them at the sitemap", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Allow: \//);
  expect(robots).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
});

test("live pages ask to be indexed and send no noindex header", async ({ page, request }) => {
  await page.goto("/products/halad-special");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index, follow/);
  const response = await request.get("/blog/soil-health");
  expect(response.headers()["x-robots-tag"]).toBeUndefined();
});
