import { expect, test } from "@playwright/test";

// Until launch the live build has no confirmed numbers and no real farmer
// videos: nothing may point at what is not there, and a callback is always
// on offer. (Nothing is sent: production refuses the test sink.)
test("the live homepage offers three ways in, with no farmer videos yet", async ({ page }) => {
  await page.goto("/");
  const offers = page.getByRole("region", { name: "Where would you like to start?" });
  await expect(offers.getByRole("heading", { level: 3 })).toHaveText(["Order direct", "Crop advice", "Field visits and demos"]);
});

test("ordering from a live product page opens the callback with the product attached", async ({ page }) => {
  await page.goto("/products/halad-special");
  await page.getByRole("main").getByRole("button", { name: "Order Halad Special" }).click();
  const dialog = page.getByRole("dialog", { name: "Order Halad Special" });
  await expect(dialog.getByRole("radio", { name: "Order products" })).toBeChecked();
  await expect(dialog.locator('input[name="product"]')).toHaveValue("Halad Special");
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the live contact bar offers only a callback until the numbers are confirmed", async ({ page }) => {
    await page.goto("/products");
    const bar = page.locator(".contact-bar");
    await expect(bar).toBeVisible();
    await expect(bar.locator("a")).toHaveCount(0);
    await bar.getByRole("button", { name: "Request a callback" }).click();
    await expect(page.getByRole("dialog", { name: "Request a callback" })).toBeVisible();
  });
});
