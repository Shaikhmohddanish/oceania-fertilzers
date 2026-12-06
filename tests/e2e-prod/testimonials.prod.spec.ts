import { expect, test } from "@playwright/test";

// The live build has no results or videos until the client supplies real
// ones: their sections, headings included, are absent, and the page still
// opens on the campaign and closes on the farm form.
test("the live testimonials page shows no results, no videos and no headings for them", async ({ page }) => {
  await page.goto("/testimonials");
  await expect(page.getByRole("heading", { level: 1, name: "Healthier turmeric, higher profits" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Results from the field" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Testimonial videos" })).toHaveCount(0);
  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(page.getByRole("form", { name: "Tell us about your farm" })).toBeVisible();
});

test("the live testimonials page shows no unverified contacts", async ({ page }) => {
  await page.goto("/testimonials");
  await expect(page.getByText("Call or WhatsApp")).toHaveCount(0);
  await expect(page.getByText(/XXXXX|to be confirmed/)).toHaveCount(0);
});
