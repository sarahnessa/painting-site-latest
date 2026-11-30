import { defineConfig, devices } from "@playwright/test";

// Test against the production build in CI (or when TEST_PROD=true), otherwise use dev server
const isProdTest = !!process.env.CI || process.env.TEST_PROD === "true";

const PORT = isProdTest ? 4173 : 5173;
const BASE_PATH = isProdTest ? "/painting-site-latest/" : "/";
const BASE_URL = `http://localhost:${PORT}${BASE_PATH}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "html",
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
  },

  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],

  webServer: {
    command: isProdTest ? "npm run build && npm run preview" : "npm run dev",
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
  },
});
