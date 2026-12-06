import { expect, test, type Page } from "@playwright/test";
import { ROUTES } from "./routes";

const ldTypes = async (page: Page) =>
  (await page.locator('script[type="application/ld+json"]').allTextContents()).map((text) => JSON.parse(text)["@type"]);

for (const route of ROUTES) {
  test(`${route} has one h1, a canonical address and a description search engines show whole`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCount(1);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    // The home page's canonical is the bare origin, with or without its slash.
    expect(canonical).toMatch(route === "/" ? /^https?:\/\/[^/]+\/?$/ : new RegExp(`^https?://[^/]+${route}$`));
    const description = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
    expect(description.length, description).toBeGreaterThanOrEqual(50);
    expect(description.length, description).toBeLessThanOrEqual(160);
  });
}

test("the homepage describes the company and the site", async ({ page }) => {
  await page.goto("/");
  const types = await ldTypes(page);
  expect(types).toContain("Organization");
  expect(types).toContain("WebSite");
});

test("no page claims a video that has no YouTube link yet", async ({ page }) => {
  for (const route of ["/", "/testimonials", "/products/bingorhiza"]) {
    await page.goto(route);
    expect(await ldTypes(page), route).not.toContain("VideoObject");
  }
});

for (const route of ["/", "/products/halad-special", "/blog/soil-health"]) {
  test(`${route} has a share image`, async ({ page, request }) => {
    await page.goto(route);
    const image = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(image).toBeTruthy();
    const response = await request.get(new URL(image!).pathname + new URL(image!).search);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
  });
}

test("a review build shuts crawlers out", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/User-Agent: \*\s+Disallow: \//i);
});

test("the sitemap lists the pages", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const route of ["/products/halad-special", "/blog/soil-health", "/privacy"]) expect(xml).toContain(`${route}</loc>`);
});
