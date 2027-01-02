import { expect, test } from '@playwright/test';
import { findViolations } from './accessibility.ts';

test('o aviso some em 6 segundos, mas espera o ponteiro sair', async ({ page }) => {
  await page.clock.install();
  await page.goto('/components');
  await page.getByRole('button', { name: 'Mostrar aviso', exact: true }).click();
  const toast = page.getByText('Senha trocada.');
  await expect(toast).toBeVisible();

  await toast.hover();
  await page.clock.runFor(10_000);
  await expect(toast).toBeVisible();

  await page.mouse.move(0, 700);
  await page.clock.runFor(5_000);
  await expect(toast).toBeVisible();
  await page.clock.runFor(1_500);
  await expect(toast).toBeHidden();
});

test('o aviso com ação fica até a pessoa escolher', async ({ page }) => {
  await page.clock.install();
  await page.goto('/components');
  await page.getByRole('button', { name: 'Mostrar aviso com ação' }).click();
  const toast = page.getByText('Há uma versão nova do LARGO.');

  await page.clock.runFor(60_000);
  await expect(toast).toBeVisible();
  expect(await findViolations(page)).toEqual([]);

  await page.getByRole('button', { name: 'Fechar', exact: true }).last().click();
  await expect(toast).toBeHidden();
});

test('o diálogo abre e fecha pelo teclado e devolve o foco', async ({ page }) => {
  await page.goto('/components');
  const opener = page.getByRole('button', { name: 'Sair de todos' });
  const dialog = page.getByRole('dialog', { name: 'Sair de todos os aparelhos?' });

  await opener.press('Enter');
  await expect(dialog).toBeVisible();
  expect(await findViolations(page)).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test('o diálogo fecha em "Cancelar" e no fundo', async ({ page }) => {
  await page.goto('/components');
  const opener = page.getByRole('button', { name: 'Sair de todos' });
  const dialog = page.getByRole('dialog');

  await opener.click();
  await dialog.getByRole('button', { name: 'Cancelar' }).click();
  await expect(dialog).toBeHidden();

  await opener.click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test('o diálogo que pede código só fecha em "Cancelar" e Esc, e reabre vazio', async ({ page }) => {
  await page.goto('/components');
  const opener = page.getByRole('button', { name: 'Digitar o código' });
  const dialog = page.getByRole('dialog', { name: 'Digitar o código' });
  const code = dialog.getByLabel('Código do diálogo');

  await opener.press('Enter');
  await code.fill('482913');
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await expect(code).toHaveValue('482913');

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();

  await opener.click();
  await expect(code).toHaveValue('');
});
