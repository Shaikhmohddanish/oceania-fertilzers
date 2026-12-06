import AxeBuilder from "@axe-core/playwright";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

const SINK = join(process.cwd(), "test-results", "forms.jsonl");
const delivered = () => (existsSync(SINK) ? readFileSync(SINK, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line)) : []);
const uniqueMobile = () => `98${String(Date.now()).slice(-8)}`;

test("the campaign opens the page and a row of field results follows, the rest on demand", async ({ page }) => {
  await page.goto("/testimonials");
  await expect(page.getByRole("heading", { level: 1, name: "Healthier turmeric, higher profits" })).toBeVisible();
  const region = page.getByRole("region", { name: "Results from the field" });
  const cards = region.getByRole("article");
  await expect(cards).toHaveCount(3);
  const toggle = region.getByRole("button", { name: "Show all 6 results" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(cards).toHaveCount(6);
  await expect(region.getByRole("button", { name: "Show fewer results" })).toHaveAttribute("aria-expanded", "true");
  await expect(cards.first().getByText("Farmer details")).toBeVisible();
  await cards.first().getByText("Farmer details").click();
  await expect(cards.first().getByText("Sowing date")).toBeVisible();
  expect(await region.textContent()).not.toMatch(/phone|mobile/i);
});

test("WhatsApp is offered only for a verified number", async ({ page }) => {
  await page.goto("/testimonials");
  await expect(page.getByRole("link", { name: "Continue on WhatsApp" })).toHaveCount(0);
});

test("a farm enquiry is confirmed and saved", async ({ page }) => {
  await page.goto("/testimonials");
  const form = page.getByRole("form", { name: "Tell us about your farm" });
  const mobile = uniqueMobile();
  await page.waitForLoadState("networkidle"); // the form times itself from hydration
  await page.waitForTimeout(3200);
  await form.getByLabel("Your name").fill("Test Farmer");
  await form.getByLabel("Village or town").fill("Bori");
  await form.getByLabel("Crop").fill("Soybean");
  await form.getByLabel("Area in acres").fill("3");
  await form.getByLabel("Mobile number").fill(mobile);
  await form.getByRole("button", { name: "Talk to Oceania" }).click();
  await expect(form.getByRole("status")).toContainText("Thank you");
  await expect.poll(() => delivered().some((r) => r.kind === "enquiry" && r.form === "farm" && r.mobile === mobile && r.village === "Bori")).toBe(true);
});

test("a farm enquiry missing its village says so beside the field", async ({ page }) => {
  await page.goto("/testimonials");
  const form = page.getByRole("form", { name: "Tell us about your farm" });
  await page.waitForLoadState("networkidle"); // the form times itself from hydration
  await page.waitForTimeout(3200);
  await form.getByLabel("Your name").fill("Test Farmer");
  await form.getByLabel("Mobile number").fill(uniqueMobile());
  await form.getByLabel("Village or town").evaluate((el) => el.removeAttribute("required"));
  await form.getByRole("button", { name: "Talk to Oceania" }).click();
  await expect(form.getByText("Enter your village or town")).toBeVisible();
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("every field result shows, with no toggle", async ({ page }) => {
    await page.goto("/testimonials");
    const region = page.getByRole("region", { name: "Results from the field" });
    await expect(region.getByRole("article")).toHaveCount(6);
    await expect(region.getByRole("button", { name: /Show all/ })).toHaveCount(0);
  });

  test("a farm enquiry still saves", async ({ page }) => {
    await page.goto("/testimonials");
    const form = page.getByRole("form", { name: "Tell us about your farm" });
    const mobile = uniqueMobile();
    await form.getByLabel("Your name").fill("No Script Farmer");
    await form.getByLabel("Village or town").fill("Kalamnuri");
    await form.getByLabel("Mobile number").fill(mobile);
    await form.getByRole("button", { name: "Talk to Oceania" }).click();
    await expect.poll(() => delivered().some((r) => r.kind === "enquiry" && r.form === "farm" && r.mobile === mobile)).toBe(true);
  });
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 320, height: 700 } });

  test("nothing scrolls sideways", async ({ page }) => {
    await page.goto("/testimonials");
    const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(scroll).toBeLessThanOrEqual(client);
  });
});

test("the testimonials page has no WCAG A or AA violations", async ({ page }) => {
  await page.goto("/testimonials");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
