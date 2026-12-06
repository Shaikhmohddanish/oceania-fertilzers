import { expect, test } from "@playwright/test";

// The live About page keeps its story and mission; the timeline, the team
// and the contact details wait for the client's real ones.
test("the live about page shows no placeholder team, timeline or contacts", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("#mission")).toBeAttached();
  await expect(page.locator("#story")).toBeAttached();
  await expect(page.locator("#team")).toHaveCount(0);
  await expect(page.locator("#timeline")).toHaveCount(0);
  const band = page.getByRole("region", { name: "Contact us" });
  await expect(band.getByText(/XXXXX|to be confirmed/)).toHaveCount(0);
  await expect(band.getByRole("link", { name: "Send us a message" })).toBeVisible();
});
