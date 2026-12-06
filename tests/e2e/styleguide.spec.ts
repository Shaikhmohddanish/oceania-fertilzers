import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the review styleguide renders the design system", async ({ page }) => {
  const response = await page.goto("/styleguide");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Oceania design system" })).toBeVisible();
});

test("the styleguide has no WCAG A or AA violations", async ({ page }) => {
  await page.goto("/styleguide");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test("the dialog opens, closes on Escape and returns focus", async ({ page }) => {
  await page.goto("/styleguide");
  const trigger = page.getByRole("button", { name: "Open a dialog" });
  await trigger.click();
  await expect(page.getByRole("dialog", { name: "Team member" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
