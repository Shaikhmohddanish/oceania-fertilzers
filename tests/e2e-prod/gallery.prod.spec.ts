import { expect, test } from "@playwright/test";

// Until the client supplies real results the live gallery says so plainly:
// no cards, no filters, one way on.
test("the live gallery shows an honest empty state, with no filters", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.getByRole("heading", { level: 1, name: "Oceania Fertilizers gallery" })).toBeVisible();
  await expect(page.getByText("Results from this season's fields will appear here soon.")).toBeVisible();
  await expect(page.getByRole("list", { name: "Results" })).toHaveCount(0);
  await expect(page.getByRole("radio")).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("link", { name: "See our products" })).toHaveAttribute("href", "/products");
});
