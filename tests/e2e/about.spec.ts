import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the page opens on the statement and carries every section the footer links to", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1, name: "Better farming begins with better understanding." })).toBeVisible();
  for (const id of ["mission", "story", "timeline", "team"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
});

test.describe("at 1440 x 900", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("the hero photograph runs the full width, with the statement and its action on it", async ({ page }) => {
    await page.goto("/about");
    const media = await page.locator(".about-hero__media").boundingBox();
    expect(media!.x).toBe(0);
    expect(media!.width).toBeGreaterThanOrEqual(1420);
    const action = await page.getByRole("main").getByRole("link", { name: "Explore our products" }).boundingBox();
    expect(action!.y + action!.height).toBeLessThanOrEqual(900);
    expect(action!.y).toBeGreaterThan(media!.y);
    expect(action!.y + action!.height).toBeLessThanOrEqual(media!.y + media!.height);
  });
});

test("longer passages start short, with Read more for the rest", async ({ page }) => {
  await page.goto("/about");
  for (const [section, rest] of [
    ["#story", "Our purpose is rooted in learning"],
    ["#mission", "Oceania brings product information"],
  ]) {
    const passage = page.locator(section).getByText(rest);
    await expect(passage).toBeHidden();
    await page.locator(section).getByRole("button", { name: "Read more" }).click();
    await expect(passage).toBeVisible();
  }
});

test("a footer link lands on its section", async ({ page }) => {
  await page.goto("/about#mission");
  await expect(page.locator("#mission")).toBeInViewport();
});

test("a team member's + opens their bio", async ({ page }) => {
  await page.goto("/about");
  await page.locator("#team").getByRole("button", { name: /^More about / }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("the contact band shows the head office on the map of India", async ({ page }) => {
  await page.goto("/about");
  const band = page.getByRole("region", { name: "Contact us" });
  await expect(band.getByRole("img", { name: /Map of India/ })).toBeVisible();
  await expect(band.locator(".india-map__hq")).toContainText("Hingoli");
  await expect(band.getByRole("link", { name: "Send us a message" })).toHaveAttribute("href", "/contact");
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 320, height: 700 } });

  test("nothing scrolls sideways", async ({ page }) => {
    await page.goto("/about");
    const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(scroll).toBeLessThanOrEqual(client);
  });
});

test("the about page has no WCAG A or AA violations", async ({ page }) => {
  await page.goto("/about");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test.describe("at 1280 x 800", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("a team bio opens in the middle of the screen", async ({ page }) => {
    await page.goto("/about");
    await page.locator("#team").getByRole("button", { name: /^More about / }).first().click();
    const box = (await page.locator("dialog[open]").boundingBox())!;
    expect(Math.abs(box.x - (1280 - box.width) / 2)).toBeLessThanOrEqual(1);
    expect(Math.abs(box.y - (800 - box.height) / 2)).toBeLessThanOrEqual(1);
  });
});
