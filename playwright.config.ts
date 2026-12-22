import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: { baseURL: "http://127.0.0.1:3271" },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3271",
    url: "http://127.0.0.1:3271",
  },
  projects: [
    {
      name: "phone",
      use: { browserName: "chromium", viewport: { width: 375, height: 812 } },
    },
    {
      name: "tablet",
      use: {
        browserName: "webkit",
        viewport: { width: 820, height: 1180 },
        hasTouch: true,
      },
    },
  ],
});
