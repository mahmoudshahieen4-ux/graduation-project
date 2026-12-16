import { defineConfig, devices } from "@playwright/test";

const port = process.env.PLAYWRIGHT_PORT || "3000";
const baseUrl = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: baseUrl,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "npm run demo",
    url: `${baseUrl}/healthz`,
    reuseExistingServer: true,
    timeout: 60_000,
    env: {
      DEMO_PORT: port,
      DISABLE_HMR: "true",
      DISABLE_MONGODB: "true",
      ENABLE_DEMO: "true",
      VITE_API_BASE: baseUrl,
    },
  },
});
