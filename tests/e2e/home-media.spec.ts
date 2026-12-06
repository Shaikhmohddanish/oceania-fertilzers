import { expect, test } from "@playwright/test";

const VIDEOS = "Farmers who choose to understand before they decide.";
const YOUTUBE = /(^|\.)(youtube\.com|youtube-nocookie\.com|ytimg\.com)$/;

test("nothing loads from YouTube before a visitor plays a video", async ({ page }) => {
  const youtube: string[] = [];
  page.on("request", (request) => {
    if (YOUTUBE.test(new URL(request.url()).hostname)) youtube.push(request.url());
  });
  await page.goto("/");
  await page.getByRole("region", { name: VIDEOS }).scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  expect(youtube).toEqual([]);
});

test("each sample video card shows its farmer, place and crop on separate lines", async ({ page }) => {
  await page.goto("/");
  const region = page.getByRole("region", { name: VIDEOS });
  const card = region.getByRole("listitem").filter({ hasText: "Santosh Patil" });
  await expect(card.getByText("Hingoli", { exact: true })).toBeVisible();
  await expect(card.getByText("Soybean", { exact: true })).toBeVisible();
  await expect(card.getByText("Coming soon")).toBeVisible();
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the video row moves with its next and previous buttons", async ({ page }) => {
    await page.goto("/");
    const region = page.getByRole("region", { name: VIDEOS });
    await region.scrollIntoViewIfNeeded();
    const track = region.getByRole("list");
    const start = await track.evaluate((el) => el.scrollLeft);
    await region.getByRole("button", { name: "Next videos" }).click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(start + 100);
    const moved = await track.evaluate((el) => el.scrollLeft);
    await region.getByRole("button", { name: "Previous videos" }).click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeLessThan(moved - 100);
  });
});

test("each practice links to its published guide, and the section to the blog", async ({ page }) => {
  await page.goto("/");
  const region = page.getByRole("region", { name: "Small changes. Big impact." });
  const guides = [
    ["Soil health", "soil-health"],
    ["Water management", "water-management"],
    ["Right product", "choosing-the-right-input"],
    ["Crop rotation", "crop-rotation"],
    ["Sustainable farming", "sustainable-farming"],
  ];
  for (const [name, slug] of guides) {
    await expect(region.getByRole("link", { name, exact: true })).toHaveAttribute("href", `/blog/${slug}`);
  }
  await expect(region.getByRole("link", { name: "Read the practice guides" })).toHaveAttribute("href", "/blog");
});
