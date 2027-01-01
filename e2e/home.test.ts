import { expect, test } from '@playwright/test';

test('a página inicial abre e cabe na tela do celular', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'LARGO' })).toBeVisible();
  await expect(page.getByText('Em construção.')).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('a página só aceita o que vem do próprio app', async ({ page }) => {
  const blocked: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') blocked.push(message.text());
  });

  const response = await page.goto('/');
  await page.waitForLoadState('networkidle');
  const headers = response?.headers() ?? {};

  expect(headers['content-security-policy']).toContain("default-src 'self'");
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers).toMatchObject({
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'strict-origin-when-cross-origin',
    'permissions-policy': 'camera=(), geolocation=(), microphone=()',
    'cross-origin-opener-policy': 'same-origin',
  });
  expect(blocked).toEqual([]);

  // Um script embutido sem o nonce da resposta não roda.
  const ran = await page.evaluate(() => {
    const script = document.createElement('script');
    script.textContent = 'globalThis.injected = true';
    document.head.append(script);
    return 'injected' in globalThis;
  });
  expect(ran).toBe(false);
});
