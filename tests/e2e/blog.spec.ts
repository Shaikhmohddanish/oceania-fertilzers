import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const NEWEST_FIRST = ["Sustainable farming", "Crop rotation", "Choosing the right input", "Water management", "Soil health"];

test("the Learn hub lists the guides newest first", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1, name: "Learn farming together" })).toBeVisible();
  const titles = await page.getByRole("main").getByRole("article").getByRole("heading").allTextContents();
  expect(titles.map((t) => NEWEST_FIRST.findIndex((start) => t.startsWith(start)))).toEqual([0, 1, 2, 3, 4]);
});

// The client's notes on the brand proposal: "Learn farming together", farmer videos about farming.
test("the header calls the hub Learn and marks it as the current page", async ({ page }) => {
  await page.goto("/blog");
  const learn = page.getByRole("banner").getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Learn" });
  await expect(learn).toHaveAttribute("href", "/blog");
  await expect(learn).toHaveAttribute("aria-current", "page");
});

test("farmer videos about farming come before the guides", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("region", { name: "Farmer videos about farming" })).toBeVisible();
  const order = await page.locator("main > section").evaluateAll((all) => all.map((s) => s.getAttribute("aria-labelledby")));
  expect(order.indexOf("videos-title")).toBeLessThan(order.lastIndexOf("blog-title"));
  await expect(page.locator("#videos-title")).toHaveText("Farmer videos about farming");
});

test("the home page's link to the farmer videos lands with their heading clear of the header", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/blog#videos-title");
  await page.waitForTimeout(300);
  const header = (await page.getByRole("banner").boundingBox())!;
  const heading = (await page.locator("#videos-title").boundingBox())!;
  expect(heading.y).toBeGreaterThanOrEqual(header.y + header.height);
  expect(heading.y).toBeLessThan(800 / 2);
});

test("a guide's breadcrumb leads back to Learn", async ({ page }) => {
  await page.goto("/blog/soil-health");
  const crumbs = page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link");
  await expect(crumbs).toHaveText(["Home", "Learn"]);
  await expect(crumbs.last()).toHaveAttribute("href", "/blog");
});

test("a category page lists that category's posts", async ({ page }) => {
  await page.goto("/blog/category/practices");
  await expect(page.getByRole("heading", { level: 1, name: "Practices" })).toBeVisible();
  await expect(page.getByRole("main").getByRole("article")).toHaveCount(5);
});

test("a guide shows its title, date, cover, contents and related products", async ({ page, request }) => {
  await page.goto("/blog/soil-health");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Soil health");
  await expect(page.locator("main time[datetime]").first()).toBeVisible();
  await expect(page.locator(".post__cover img")).toBeVisible();
  const toc = page.getByRole("navigation", { name: "On this page" });
  await expect(toc.getByRole("link").first()).toBeVisible();
  const first = toc.getByRole("link").first();
  const target = (await first.getAttribute("href"))!;
  await expect(page.locator(target)).toBeAttached();
  // One evaluation only: Playwright's Firefox crashes when a role locator is counted and then evaluated.
  const hrefs = await page.getByRole("region", { name: "Related products" }).getByRole("link").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect((await request.get(href!)).status(), href!).toBe(200);
  }
});

test("a guide carries BlogPosting structured data", async ({ page }) => {
  await page.goto("/blog/water-management");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const posting = blocks.map((b) => JSON.parse(b)).find((d) => d["@type"] === "BlogPosting");
  expect(posting).toMatchObject({ headline: expect.stringContaining("Water management"), author: { name: "Oceania Fertilizers" } });
});

test("unknown posts and categories are real 404s", async ({ request }) => {
  expect((await request.get("/blog/no-such-post")).status()).toBe(404);
  expect((await request.get("/blog/category/crop-guides")).status()).toBe(404);
});

test("the homepage's practice cards and the footer's Sustainability lead to their guides", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Soil health/ }).first()).toHaveAttribute("href", "/blog/soil-health");
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Sustainability" })).toHaveAttribute("href", "/blog/sustainable-farming");
});

test("the FAQ answers each question and carries FAQPage structured data", async ({ page }) => {
  await page.goto("/faq");
  await expect(page.getByRole("heading", { level: 1, name: "Frequently asked questions" })).toBeVisible();
  const first = page.getByRole("main").locator("details").first();
  await first.locator("summary").click();
  await expect(first).toHaveAttribute("open", "");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const faq = blocks.map((b) => JSON.parse(b)).find((d) => d["@type"] === "FAQPage");
  expect(faq.mainEntity.length).toBeGreaterThanOrEqual(8);
});

test("the forms' privacy links lead to the privacy policy", async ({ page }) => {
  await page.goto("/contact");
  const link = page.getByRole("form", { name: "Send us a message" }).getByRole("link", { name: "Privacy policy" });
  await expect(link).toHaveAttribute("href", "/privacy");
  await link.click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacy policy" })).toBeVisible();
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 320, height: 700 } });

  for (const path of ["/blog", "/blog/soil-health", "/faq", "/privacy"]) {
    test(`nothing scrolls sideways on ${path}`, async ({ page }) => {
      await page.goto(path);
      const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(scroll).toBeLessThanOrEqual(client);
    });
  }
});

for (const path of ["/blog", "/blog/crop-rotation", "/faq", "/privacy"]) {
  test(`${path} has no WCAG A or AA violations`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
}
