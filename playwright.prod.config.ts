import { defineConfig, devices } from "@playwright/test";

// The live (production) build: no samples, no review gate. Runs on its own
// (npm run e2e:prod), because it needs a production build of its own.
const PORT = Number(process.env.E2E_PROD_PORT ?? 3200);
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "tests/e2e-prod",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: BASE_URL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run clean && npm run build && npm start -- --port ${PORT}`,
    url: `${BASE_URL}/`,
    reuseExistingServer: false,
    timeout: 300_000,
    env: { SITE_ENV: "production", SITE_URL: BASE_URL },
  },
});
