import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);
const BASE_URL = `http://localhost:${PORT}`;
const REVIEW = { username: "reviewer", password: "review-e2e-secret" };

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    httpCredentials: REVIEW,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    // A fresh review build every run, so the baked SITE_ENV always matches.
    command: `npm run clean && npm run build && npm start -- --port ${PORT}`,
    url: `${BASE_URL}/mr`,
    reuseExistingServer: process.env.PW_REUSE === "1",
    timeout: 300_000,
    env: {
      SITE_ENV: "review",
      SITE_URL: BASE_URL,
      REVIEW_USER: REVIEW.username,
      REVIEW_PASSWORD: REVIEW.password,
      FORMS_TEST_SINK_FILE: "test-results/forms.jsonl",
    },
  },
});
