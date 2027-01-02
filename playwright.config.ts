import { defineConfig, devices } from '@playwright/test';

const phone = { width: 360, height: 800 };
const chromium = { ...devices['Desktop Chrome'], viewport: phone };
const webkit = { ...devices['Desktop Safari'], viewport: phone };

// Todos mexem no mesmo dono, e por isso rodam um por vez, inclusive entre os navegadores.
const access = { testMatch: 'access/*.test.ts', workers: 1, fullyParallel: false };

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  globalTimeout: 10 * 60_000,
  // O service worker fica ligado só nos testes que abrem o app sem internet.
  use: { baseURL: 'http://localhost:4173', serviceWorkers: 'block' },
  webServer: {
    command: 'node e2e/start-app.ts',
    port: 4173,
    // Na primeira vez, o Supabase baixa as imagens.
    timeout: 5 * 60_000,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5_000 },
  },
  globalTeardown: './e2e/stop-supabase.ts',
  projects: [
    { name: 'chromium', testIgnore: 'access/**', use: chromium },
    { name: 'webkit', testIgnore: 'access/**', use: webkit },
    { name: 'access-chromium', ...access, use: chromium },
    {
      name: 'access-webkit',
      ...access,
      // O Playwright só controla o service worker no Chromium.
      testIgnore: 'access/offline.test.ts',
      use: webkit,
      dependencies: ['access-chromium'],
    },
  ],
});
