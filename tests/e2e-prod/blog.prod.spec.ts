import { expect, test } from "@playwright/test";

// The starter guides are published, not drafts: the live build lists all
// five, and the footer's Sustainability lands on its guide.
test("the live blog lists the five guides", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1, name: "Learn farming together" })).toBeVisible();
  await expect(page.getByRole("main").getByRole("article")).toHaveCount(5);
  // No real farmer video yet: no empty videos section.
  await expect(page.getByRole("region", { name: "Farmer videos about farming" })).toHaveCount(0);
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Sustainability" })).toHaveAttribute("href", "/blog/sustainable-farming");
});

test("the live FAQ and privacy policy are published", async ({ request }) => {
  expect((await request.get("/faq")).status()).toBe(200);
  expect((await request.get("/privacy")).status()).toBe(200);
});
