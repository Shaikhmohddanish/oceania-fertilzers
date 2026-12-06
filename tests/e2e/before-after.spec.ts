import { expect, test } from "@playwright/test";

const near = (value: number) => new RegExp(`^(${value - 1}|${value}|${value + 1})$`);

test.describe("with a mouse", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("the line follows the pointer across a result and returns to the middle when it leaves", async ({ page }) => {
    await page.goto("/testimonials");
    const compare = page.locator(".compare").first();
    await compare.scrollIntoViewIfNeeded();
    const box = (await compare.boundingBox())!;
    const slider = compare.locator('[role="slider"]');

    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
    await expect(slider).toHaveAttribute("aria-valuenow", near(80));
    await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2);
    await expect(slider).toHaveAttribute("aria-valuenow", near(20));
    await page.mouse.move(box.x - 40, box.y - 40);
    await expect(slider).toHaveAttribute("aria-valuenow", "50");
  });
});

test.describe("on a touch screen", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("a tap moves the line to the finger", async ({ page }) => {
    await page.goto("/testimonials");
    const compare = page.locator(".compare").first();
    await compare.scrollIntoViewIfNeeded();
    const box = (await compare.boundingBox())!;
    await page.touchscreen.tap(box.x + box.width * 0.25, box.y + box.height / 2);
    await expect(compare.locator('[role="slider"]')).toHaveAttribute("aria-valuenow", near(25));
  });
});
