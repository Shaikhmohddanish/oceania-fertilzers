import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const RESULTS = "Product results: before and after";
const cardTops = (page: Page) =>
  page
    .getByRole("main")
    .getByRole("list", { name: "Products" })
    .getByRole("listitem")
    .evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().top)));

test.describe("at 1280 x 800", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("the collection shows all eight products, two to a row", async ({ page }) => {
    await page.goto("/products");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const tops = await cardTops(page);
    expect(tops).toHaveLength(8);
    expect(tops[0]).toBe(tops[1]);
    expect(tops[2]).toBeGreaterThan(tops[1]);
  });
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the collection stacks one product to a row", async ({ page }) => {
    await page.goto("/products");
    const tops = await cardTops(page);
    expect(tops[1]).toBeGreaterThan(tops[0]);
  });

  test("no products page scrolls sideways at 320 wide", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const path of ["/products", "/products/method/fertigation", "/products/halad-special", "/products/bingorhiza"]) {
      await page.goto(path);
      const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(scroll, path).toBeLessThanOrEqual(client);
    }
  });
});

test("only methods in use get a page", async ({ page }) => {
  expect((await page.goto("/products/method/fertigation"))?.status()).toBe(200);
  await expect(page.getByRole("main").getByRole("list", { name: "Products" }).getByRole("link", { name: "Halad Special" })).toBeVisible();
  expect((await page.goto("/products/method/foliar"))?.status()).toBe(404);
  expect((await page.goto("/products/not-a-product"))?.status()).toBe(404);
});

test("the Halad Special page lists packaging, dosage and method, and questions name the product", async ({ page }) => {
  await page.goto("/products/halad-special");
  await expect(page.getByRole("heading", { level: 1, name: "Halad Special" })).toBeVisible();
  for (const term of ["Packaging", "Dosage", "Method of application"]) {
    await expect(page.getByRole("main").getByText(term, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole("main").getByRole("link", { name: "Ask a question" })).toHaveAttribute("href", "/contact?product=halad-special");
});

// Direct ordering, from the brand proposal: a callback, never a cart or a price.
test("ordering a product asks for a callback with the product attached, and it reaches the team", async ({ page }) => {
  await page.goto("/products/halad-special");
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() => performance.now() > 3200);
  await page.getByRole("main").getByRole("button", { name: "Order Halad Special" }).click();
  const dialog = page.getByRole("dialog", { name: "Order Halad Special" });
  await expect(dialog.getByText("Leave your number and our team will call to take your order.")).toBeVisible();
  await expect(dialog.getByRole("radio", { name: "Order products" })).toBeChecked();
  const name = `Order test ${Date.now()}`;
  await dialog.getByLabel("Your name").fill(name);
  await dialog.getByLabel("Mobile number").fill("98765 01234");
  await dialog.getByRole("button", { name: "Call me back" }).click();
  await expect(dialog.getByRole("status")).toHaveText("Thank you. Our team will call you back.");
  const sink = join(process.cwd(), "test-results", "forms.jsonl");
  const records = readFileSync(sink, "utf8").trim().split("\n").map((line) => JSON.parse(line));
  expect(records.filter((r) => r.name === name)).toEqual([
    expect.objectContaining({ form: "callback", interest: "Order products", product: "Halad Special", page: "/products/halad-special" }),
  ]);
  await expect(page.getByRole("main")).not.toContainText(/₹|price/i);
});

test("results show only where a product has them", async ({ page }) => {
  await page.goto("/products/halad-special");
  await expect(page.getByRole("heading", { name: RESULTS })).toHaveCount(0);
  await page.goto("/products/bingorhiza");
  await expect(page.getByRole("heading", { name: RESULTS })).toBeVisible();
  await expect(page.getByRole("slider", { name: "Before and after" }).first()).toBeVisible();
});

test("a product page describes itself to search engines", async ({ page }) => {
  await page.goto("/products/halad-special");
  const types = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((block) => JSON.parse(block)["@type"]);
  expect(types).toEqual(expect.arrayContaining(["Product", "BreadcrumbList"]));
});

test("the products pages have no WCAG A or AA violations", async ({ page }) => {
  for (const path of ["/products", "/products/halad-special", "/products/bingorhiza"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${path} ${v.id}: ${v.nodes.length}`)).toEqual([]);
  }
});
