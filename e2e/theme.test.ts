import { expect, test, type Page } from '@playwright/test';

const toDark = 'Mudar para o tema escuro';
const toLight = 'Mudar para o tema claro';

const colorScheme = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);

test.use({ colorScheme: 'light' });

test('o tema escolhido vale desde o primeiro desenho ao reabrir', async ({ page }) => {
  await page.goto('/components');
  await page.getByRole('button', { name: toDark }).click();
  expect(await colorScheme(page)).toBe('dark');

  // Guarda o tema de quando o body aparece, antes de o app carregar.
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (!document.body) return;
      observer.disconnect();
      sessionStorage.setItem('first-theme', document.documentElement.dataset.theme ?? 'system');
    }).observe(document, { childList: true, subtree: true });
  });
  await page.reload();

  expect(await page.evaluate(() => sessionStorage.getItem('first-theme'))).toBe('dark');
  expect(await colorScheme(page)).toBe('dark');
  await expect(page.getByRole('button', { name: toLight })).toBeVisible();
});

test('voltar ao tema do sistema faz o app segui-lo de novo', async ({ page }) => {
  await page.goto('/components');
  await page.getByRole('button', { name: toDark }).click();
  await page.getByRole('button', { name: toLight }).click();

  await page.emulateMedia({ colorScheme: 'dark' });

  await expect(page.getByRole('button', { name: toLight })).toBeVisible();
});
