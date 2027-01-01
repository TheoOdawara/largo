import { defineConfig, devices } from '@playwright/test';

const phone = { width: 360, height: 800 };

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  globalTimeout: 5 * 60_000,
  use: { baseURL: 'http://localhost:4173' },
  webServer: { command: 'pnpm preview', port: 4173, env: { COMPONENTS_PAGE: 'true' } },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: phone } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: phone } },
  ],
});
