import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

test.use({ viewport: { width: 320, height: 700 } });

for (const route of ROUTES) {
  test(`${route} never scrolls sideways at 320px`, async ({ page }) => {
    await page.goto(route);
    const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(scroll).toBeLessThanOrEqual(client);
  });
}
