import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const explorer = (page: Page) => page.getByRole("region", { name: "Anatomy of an Oceania farmer" });

test.describe("at 1280 x 800", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("every point, chosen in turn, shows its own insight and lights its spot", async ({ page }) => {
    await page.goto("/");
    const region = explorer(page);
    await region.scrollIntoViewIfNeeded();
    const buttons = region.getByRole("button");
    await expect(buttons).toHaveCount(14);
    for (let i = 0; i < 14; i++) {
      const button = buttons.nth(i);
      const id = (await button.getAttribute("data-point"))!;
      await button.click();
      await expect(region).toHaveAttribute("data-active", id);
      await expect(region.locator(`[data-spot="${id}"]`)).toHaveAttribute("data-active", "");
      const insight = await region.locator(`[data-note="${id}"]`).evaluate((el) => el.firstChild?.textContent?.trim() ?? "");
      expect(insight).not.toBe("");
      await expect(region.getByRole("status")).toBeVisible();
      await expect(region.getByRole("status")).toContainText(insight);
    }
  });

  test("with a point chosen, the page has no WCAG A or AA violations", async ({ page }) => {
    await page.goto("/");
    // Plain selectors only: after any role-name locator, Playwright's Firefox crashes when axe evaluates the page.
    await page.locator('#anatomy button[data-point="eyes"]').click();
    const results = await new AxeBuilder({ page }).include("#anatomy").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the points stack as a list and a tap lights the matching spot", async ({ page }) => {
    await page.goto("/");
    const region = explorer(page);
    const feet = region.getByRole("button", { name: "Feet on the ground" });
    await feet.scrollIntoViewIfNeeded();
    await feet.click();
    await expect(region.locator('[data-spot="feet"]')).toHaveAttribute("data-active", "");
    await expect(region.locator('[data-note="feet"]')).toBeVisible();
    await expect(region.locator('[data-note="eyes"]')).toBeHidden();
  });
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("all fourteen labels and insights are visible", async ({ page }) => {
    await page.goto("/");
    const region = explorer(page);
    await expect(region.getByRole("button")).toHaveCount(14);
    const notes = region.locator("[data-note]");
    await expect(notes).toHaveCount(14);
    for (let i = 0; i < 14; i++) await expect(notes.nth(i)).toBeVisible();
  });
});
