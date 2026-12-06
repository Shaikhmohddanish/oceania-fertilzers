import AxeBuilder from "@axe-core/playwright";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";

const SINK = join(process.cwd(), "test-results", "forms.jsonl");
const delivered = () => (existsSync(SINK) ? readFileSync(SINK, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line)) : []);
const uniqueMobile = () => `97${String(Date.now()).slice(-8)}`;
const form = (page: Page) => page.getByRole("form", { name: "Send us a message" });

async function fill(page: Page, mobile: string) {
  const f = form(page);
  await f.getByLabel("Full name").fill("Test Agent");
  await f.getByLabel("Mobile number").fill(mobile);
  await f.getByLabel("I am a").selectOption("agent");
  await f.getByLabel("Message").fill("I would like to stock Oceania products.");
}

test("an enquiry is confirmed and saved", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForLoadState("networkidle"); // the form times itself from hydration
  await page.waitForTimeout(3200);
  const mobile = uniqueMobile();
  await fill(page, mobile);
  await form(page).getByRole("button", { name: "Send message" }).click();
  await expect(form(page).getByRole("status")).toContainText("Thank you");
  await expect.poll(() => delivered().some((r) => r.kind === "enquiry" && r.form === "contact" && r.mobile === mobile && r.role === "agent")).toBe(true);
});

test("an invalid enquiry says what to fix and goes to the first field", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForLoadState("networkidle"); // the form times itself from hydration
  await page.waitForTimeout(3200);
  await fill(page, "12");
  await form(page).getByRole("button", { name: "Send message" }).click();
  await expect(form(page).getByText("Enter a valid mobile number")).toBeVisible();
  await expect(form(page).getByLabel("Mobile number")).toBeFocused();
});

test("a double click sends one enquiry, not two", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForLoadState("networkidle"); // the form times itself from hydration
  await page.waitForTimeout(3200);
  const mobile = uniqueMobile();
  await fill(page, mobile);
  await form(page).getByRole("button", { name: "Send message" }).dblclick();
  await expect(form(page).getByRole("status")).toContainText("Thank you");
  await page.waitForTimeout(1500);
  expect(delivered().filter((r) => r.mobile === mobile)).toHaveLength(1);
});

test("the address preselects the role and the product", async ({ page }) => {
  await page.goto("/contact?role=distributor&product=halad-special");
  await expect(form(page).getByLabel("I am a")).toHaveValue("distributor");
  await expect(form(page).getByLabel(/Product/)).toHaveValue("Halad Special");
});

test("the partner map names every town, and the list gives them as text", async ({ page }) => {
  await page.goto("/contact");
  const partners = page.getByRole("region", { name: "Our partners across India" });
  await expect(partners.getByRole("img", { name: /Map of India/ })).toBeVisible();
  for (const town of ["Hingoli", "Nanded", "Ahmedabad"]) {
    await expect(partners.locator("svg title", { hasText: town })).toHaveCount(1);
    await expect(partners.getByRole("listitem").filter({ hasText: town })).toHaveCount(1);
  }
});

test("social links show only once the client gives them", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { name: "Connect with us on social" })).toHaveCount(0);
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("an enquiry still saves", async ({ page }) => {
    await page.goto("/contact");
    const mobile = uniqueMobile();
    await fill(page, mobile);
    await form(page).getByRole("button", { name: "Send message" }).click();
    await expect.poll(() => delivered().some((r) => r.form === "contact" && r.mobile === mobile)).toBe(true);
  });
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 320, height: 700 } });

  test("nothing scrolls sideways", async ({ page }) => {
    await page.goto("/contact");
    const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(scroll).toBeLessThanOrEqual(client);
  });
});

test("the contact page has no WCAG A or AA violations", async ({ page }) => {
  await page.goto("/contact");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
