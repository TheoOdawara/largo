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
