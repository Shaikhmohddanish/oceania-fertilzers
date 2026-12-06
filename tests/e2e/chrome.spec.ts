import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";

// The review server appends every saved submission here (see playwright.config.ts).
const SINK = join(process.cwd(), "test-results", "forms.jsonl");
const delivered = () => (existsSync(SINK) ? readFileSync(SINK, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);
const uniqueEmail = (tag: string) => `${tag}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}@example.com`;

async function subscribe(page: Page, email: string) {
  const form = page.getByRole("form", { name: "Newsletter" });
  await form.getByLabel("Email address").fill(email);
  await form.getByRole("checkbox").check();
  return form;
}

test("the header stays at the top while the page scrolls", async ({ page }) => {
  await page.goto("/styleguide");
  await page.mouse.wheel(0, 2000);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
  const box = await page.getByRole("banner").boundingBox();
  expect(box?.y ?? 99).toBeLessThanOrEqual(1);
});

test("the products menu opens with a click or Enter and closes on Escape, returning focus", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("banner").getByRole("navigation", { name: "Main" }).getByText("Products", { exact: true });
  await trigger.click();
  const menu = page.getByRole("banner").getByRole("navigation", { name: "Products" });
  await expect(menu.getByRole("link", { name: /Halad Special/ })).toBeVisible();
  await expect(menu.getByRole("link", { name: "All products" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(menu.getByRole("link", { name: /Halad Special/ })).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(menu.getByRole("link", { name: /Halad Special/ })).toBeVisible();
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  const menu = (page: Page) => page.getByRole("banner").getByRole("navigation", { name: "Menu" });

  test("the menu opens over the page, holds the page still, and closes on Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByText("Menu", { exact: true }).click();
    await expect(menu(page).getByRole("link", { name: "Gallery" })).toBeVisible();
    await expect(menu(page).getByRole("link", { name: "Contact us" })).toBeVisible();
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await page.keyboard.press("Escape");
    await expect(menu(page).getByRole("link", { name: "Gallery" })).toBeHidden();
  });

  test("the products open inside the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByText("Menu", { exact: true }).click();
    await menu(page).getByText("Products", { exact: true }).click();
    await expect(menu(page).getByRole("link", { name: "Halad Special" })).toBeVisible();
    await expect(menu(page).getByRole("link", { name: "All products" })).toBeVisible();
  });

  test("choosing a page in the menu closes it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByText("Menu", { exact: true }).click();
    await menu(page).getByRole("link", { name: "About us" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(menu(page).getByRole("link", { name: "Gallery" })).toBeHidden();
  });
});

test("the footer carries the skeleton's four columns", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  for (const label of ["About us", "All products", "Become a partner", "FAQs"]) {
    await expect(footer.getByRole("link", { name: label, exact: true })).toBeVisible();
  }
  await expect(footer.getByRole("link", { name: /login/i })).toHaveCount(0);
});

test("a newsletter sign-up is confirmed and saved", async ({ page }) => {
  await page.goto("/");
  const email = uniqueEmail("chrome");
  await page.waitForLoadState("networkidle"); // the form times itself from hydration
  await page.waitForTimeout(3200); // past the time-trap, as a person would be
  const form = await subscribe(page, email);
  await form.getByRole("button", { name: "Subscribe" }).click();
  await expect(form.getByRole("status")).toContainText("subscribed");
  await expect.poll(() => delivered().some((r) => r.kind === "subscriber" && r.email === email)).toBe(true);
});

test("a sign-up sent within three seconds is treated as a bot: quiet success, nothing saved", async ({ page }) => {
  // The trap times the visit on the page's own clock, from when the form goes
  // live. A busy machine can stretch an automated fill past three seconds of
  // real time, so freeze the page's clock once it has hydrated (the hero's
  // chapter buttons render only then; the footer hydrates no later).
  await page.clock.install();
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button", { name: "Biggest problem" })).toBeVisible();
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  const email = uniqueEmail("instant");
  const form = await subscribe(page, email);
  await form.getByRole("button", { name: "Subscribe" }).click();
  await page.clock.resume();
  await expect(form.getByRole("status")).toContainText("subscribed");
  // The browser measured under 3 s, so the server dropped it without saving.
  await page.waitForTimeout(500);
  expect(delivered().some((r) => r.email === email)).toBe(false);
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("the phone menu still opens", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("banner").getByText("Menu", { exact: true }).click();
    await expect(page.getByRole("banner").getByRole("navigation", { name: "Menu" }).getByRole("link", { name: "Gallery" })).toBeVisible();
  });

  test("navigation stays visible and a newsletter sign-up still saves", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Main" });
    for (const label of ["Farmer's testimonials", "Gallery", "About us", "Learn"]) {
      await expect(nav.getByRole("link", { name: label })).toBeVisible();
    }
    const email = uniqueEmail("nojs");
    const form = await subscribe(page, email);
    await form.getByRole("button", { name: "Subscribe" }).click();
    await expect.poll(() => delivered().some((r) => r.kind === "subscriber" && r.email === email)).toBe(true);
  });
});
