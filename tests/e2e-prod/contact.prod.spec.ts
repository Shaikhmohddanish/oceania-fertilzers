import { expect, test } from "@playwright/test";

// The live contact page offers the form; contacts, support lines and the
// partner map wait until the client verifies them and supplies partners.
test("the live contact page shows the form and nothing unverified", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("form", { name: "Send us a message" })).toBeVisible();
  await expect(page.getByText(/XXXXX|to be confirmed/)).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Our partners across India" })).toHaveCount(0);
});
