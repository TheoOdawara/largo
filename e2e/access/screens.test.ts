import { expect, test, type Page } from '@playwright/test';
import { findOverflow, findViolations, widths } from '../accessibility.ts';
import { createAccount, removeOwner, setUpOwner, typePassword } from './instance.ts';

/** Confere a tela aberta nas quatro larguras e nos dois temas. */
async function checkScreen(page: Page) {
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const colorScheme of ['light', 'dark'] as const) {
      // Sem animação, a conferência não espera a cena trocar de tema.
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      expect(await findViolations(page), `${width} px, ${colorScheme}`).toEqual([]);
    }
    expect(await findOverflow(page), `${width} px`).toBe(0);
  }
}

test('o primeiro acesso é acessível e cabe em toda largura', async ({ page }) => {
  await removeOwner();
  await page.goto('/setup');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByText('Digite um e-mail válido.')).toBeVisible();
  await checkScreen(page);

  await createAccount(page);
  await checkScreen(page);
});

test('"Hoje", "Ajustes" e a entrada são acessíveis e cabem em toda largura', async ({ page }) => {
  await setUpOwner(page);
  await checkScreen(page);

  await page.goto('/settings');
  await checkScreen(page);

  await page.goto('/nao-existe');
  await expect(page.getByText('Este endereço não existe.')).toBeVisible();
  await checkScreen(page);

  await page.goto('/settings');
  await page.getByRole('button', { name: 'Sair' }).click();
  await expect(page).toHaveURL('/login');
  await checkScreen(page);

  await typePassword(page);
  await expect(page.getByRole('heading', { name: 'Código do autenticador' })).toBeVisible();
  await checkScreen(page);
});
