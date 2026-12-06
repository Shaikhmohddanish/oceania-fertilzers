import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SINK = join(process.cwd(), "test-results", "forms.jsonl");
const delivered = (): Record<string, string>[] =>
  existsSync(SINK) ? readFileSync(SINK, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line)) : [];
const uniqueName = (tag: string) => `Callback ${tag} ${Date.now()}-${Math.round(Math.random() * 1e6)}`;

const bar = (page: Page) => page.locator(".contact-bar");

/** The spam guard counts from when the page opened; wait out its three seconds. */
async function settle(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() => performance.now() > 3200);
}

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the contact bar offers a callback, and the request reaches the team", async ({ page }) => {
    await page.goto("/products");
    await expect(bar(page)).toBeVisible();
    // Review builds carry masked numbers, so there is nothing to call yet.
    await expect(bar(page).locator("a")).toHaveCount(0);
    await settle(page);

    const name = uniqueName("bar");
    await bar(page).getByRole("button", { name: "Request a callback" }).click();
    const dialog = page.getByRole("dialog", { name: "Request a callback" });
    await dialog.getByLabel("Your name").fill(name);
    await dialog.getByLabel("Mobile number").fill("98765 01234");
    await dialog.getByRole("radio", { name: "Crop advice" }).check();
    await dialog.getByRole("button", { name: "Call me back" }).click();

    await expect(dialog.getByRole("status")).toHaveText("Thank you. Our team will call you back.");
    expect(delivered().filter((record) => record.name === name)).toEqual([
      expect.objectContaining({ kind: "enquiry", form: "callback", interest: "Crop advice", mobile: "98765 01234", page: "/products" }),
    ]);
  });

  test("a double tap on send makes one request", async ({ page }) => {
    await page.goto("/gallery");
    await settle(page);
    const name = uniqueName("double");
    await bar(page).getByRole("button", { name: "Request a callback" }).click();
    const dialog = page.getByRole("dialog", { name: "Request a callback" });
    await dialog.getByLabel("Your name").fill(name);
    await dialog.getByLabel("Mobile number").fill("98765 01234");
    await dialog.getByRole("radio", { name: "Something else" }).check();
    await dialog.getByRole("button", { name: "Call me back" }).dblclick();
    await expect(dialog.getByRole("status")).toHaveText("Thank you. Our team will call you back.");
    await page.waitForTimeout(1500);
    expect(delivered().filter((record) => record.name === name)).toHaveLength(1);
  });

  test("Escape closes the dialog and focus returns to the bar's button", async ({ page }) => {
    await page.goto("/about");
    const trigger = bar(page).getByRole("button", { name: "Request a callback" });
    await trigger.click();
    await expect(page.getByRole("dialog", { name: "Request a callback" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("the dialog opens in the middle of the screen, its question above the choices", async ({ page }) => {
    await page.goto("/products");
    await bar(page).getByRole("button", { name: "Request a callback" }).click();
    const dialog = page.locator("dialog[open]");
    const box = (await dialog.boundingBox())!;
    expect(Math.abs(box.x - (390 - box.width) / 2)).toBeLessThanOrEqual(1);
    expect(box.y).toBeGreaterThanOrEqual(16);
    const legend = (await dialog.locator("legend").boundingBox())!;
    const firstChoice = (await dialog.locator(".choice").first().boundingBox())!;
    expect(legend.y + legend.height).toBeLessThanOrEqual(firstChoice.y);
  });

  test("the open dialog passes an accessibility scan", async ({ page }) => {
    await page.goto("/products");
    await bar(page).getByRole("button", { name: "Request a callback" }).click();
    await expect(page.getByRole("dialog", { name: "Request a callback" })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  test("the bar steps aside while the menu is open", async ({ page }) => {
    await page.goto("/products");
    await expect(bar(page)).toBeVisible();
    await page.getByRole("banner").getByText("Menu", { exact: true }).click();
    await expect(bar(page)).toBeHidden();
  });

  test("a field brought into view by focus is never left behind the bar", async ({ page }) => {
    await page.goto("/contact");
    const send = page.getByRole("button", { name: "Send message" });
    await send.focus();
    await page.waitForTimeout(300);
    const barBox = (await bar(page).boundingBox())!;
    const box = (await send.boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(barBox.y);
  });

  test("the bar covers neither the hero's controls nor the end of the footer", async ({ page }) => {
    await page.goto("/");
    const barBox = await bar(page).boundingBox();
    const chapters = await page.locator(".hero__chapters").boundingBox();
    expect(barBox && chapters, "both on screen").toBeTruthy();
    expect(chapters!.y + chapters!.height).toBeLessThanOrEqual(barBox!.y);

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(300);
    const last = await page.locator("#site-footer a").last().boundingBox();
    const barAtEnd = await bar(page).boundingBox();
    expect(last!.y + last!.height).toBeLessThanOrEqual(barAtEnd!.y);
  });
});

test.describe("on a desktop", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("there is no bar; the header's Contact us is the way in", async ({ page }) => {
    await page.goto("/products");
    await expect(bar(page)).toBeHidden();
    await expect(page.getByRole("banner").getByRole("link", { name: "Contact us" })).toBeVisible();
  });
});

test.describe("with JavaScript off", () => {
  test.use({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });

  test("the bar's callback is a link to the contact page", async ({ page }) => {
    await page.goto("/products");
    await expect(bar(page).getByRole("link", { name: "Request a callback" })).toHaveAttribute("href", "/contact");
  });
});
