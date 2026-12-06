import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const FEATURED = [
  ["Halad Special", "/products/halad-special"],
  ["WAVES", "/products/waves"],
  ["BINGOrhiza", "/products/bingorhiza"],
  ["Sanjivani N", "/products/sanjivani-n"],
] as const;

const CREDITED = ["Yann Forget", "Dietmar Rabich", "Caleb Riston"];

test.describe("at 1280 x 800", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("the hero's headline, sentence and action fit the first screen", async ({ page }) => {
    await page.goto("/");
    const first = page.getByRole("group", { name: "1 of 3" });
    for (const target of [
      page.getByRole("heading", { level: 1 }),
      first.getByText("Crop inputs, crop advice and field visits, direct to farmers."),
      first.getByRole("link", { name: "About Oceania" }),
    ]) {
      const box = await target.boundingBox();
      expect(box, "visible on load").not.toBeNull();
      expect(box!.y + box!.height).toBeLessThanOrEqual(800);
    }
  });
});

test("where to start follows the hero: the four offers, each with one way in", async ({ page }) => {
  await page.goto("/");
  const offers = page.getByRole("region", { name: "Where would you like to start?" });
  await expect(offers.getByRole("heading", { level: 3 })).toHaveText(["Order direct", "Crop advice", "Field visits and demos", "Farmer videos"]);
  const sections = await page.locator("main > section").evaluateAll((all) => all.map((s) => s.getAttribute("aria-labelledby")));
  expect(sections.indexOf("offers-title")).toBe(1);
  await offers.getByRole("button", { name: "Ask for advice" }).click();
  await expect(page.getByRole("dialog", { name: "Ask for crop advice" }).getByRole("radio", { name: "Crop advice" })).toBeChecked();
});

test("each chapter brings up its slide", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Oceania at a glance" });
  await hero.getByRole("button", { name: "Biggest problem" }).click();
  await expect(hero.getByRole("group", { name: "2 of 3" })).toHaveAttribute("data-active", "true");
  await expect(hero.getByRole("group", { name: "1 of 3", includeHidden: true })).toHaveAttribute("inert", "");
  await hero.getByRole("button", { name: "Solution" }).click();
  await expect(hero.getByRole("group", { name: "3 of 3" })).toHaveAttribute("data-active", "true");
});

test("the first slide's photograph is fetched first", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("group", { name: "1 of 3" }).locator("img")).toHaveAttribute("fetchpriority", "high");
});

// A see-through background computes with zero alpha ("... / 0)" or rgba(0, 0, 0, 0)).
const CLEAR = /\/\s*0\)$|^rgba\(0, 0, 0, 0\)$|^transparent$/;

test("the header sits over the hero at rest and turns solid as soon as the page scrolls", async ({ page }) => {
  await page.goto("/");
  const background = () => page.getByRole("banner").evaluate((el) => getComputedStyle(el).backgroundColor);
  await expect.poll(background).toMatch(CLEAR);
  // Any further and the hero's own words would pass under a see-through header.
  await page.mouse.wheel(0, 200);
  await expect.poll(background).not.toMatch(CLEAR);
  await page.mouse.wheel(0, -200);
  await expect.poll(background).toMatch(CLEAR);
});

test("the header is solid on every other page", async ({ page }) => {
  await page.goto("/styleguide");
  const background = await page.getByRole("banner").evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(background).not.toMatch(CLEAR);
});

test("the footer credits each library photograph, linked to its source", async ({ page }) => {
  await page.goto("/");
  const credits = page.getByRole("contentinfo").locator("[data-credits]");
  await expect(credits).toContainText("Photographs:");
  for (const author of CREDITED) {
    await expect(credits.getByRole("link", { name: author })).toHaveAttribute("href", /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  }
});

test("the four featured products link to their pages", async ({ page }) => {
  await page.goto("/");
  const range = page.getByRole("region", { name: "Solutions for every stage of growth" });
  for (const [name, href] of FEATURED) {
    await expect(range.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  }
  await expect(range.getByRole("link", { name: "View all products" })).toHaveAttribute("href", "/products");
});

test("the home page has no WCAG A or AA violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("the first slide stands alone, with no controls that need JavaScript", async ({ page }) => {
    await page.goto("/");
    const hero = page.getByRole("region", { name: "Oceania at a glance" });
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(hero.getByRole("link", { name: "About Oceania" })).toBeVisible();
    await expect(hero.getByRole("button")).toHaveCount(0);
  });

  test("the header is solid over the page below the hero", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    const background = await page.getByRole("banner").evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(background).not.toBe("rgba(0, 0, 0, 0)");
  });
});
