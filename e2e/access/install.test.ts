import { devices, expect, test } from '@playwright/test';
import { findViolations } from '../accessibility.ts';
import { setUpOwner } from './instance.ts';

const notice = 'Instale o LARGO para abrir sem o navegador.';

test('onde o site abre a instalação, o aviso a abre e não volta', async ({ page }) => {
  await setUpOwner(page);
  await expect(page.getByText(notice)).toBeHidden();

  // O navegador dos testes não manda o evento que o Chrome manda.
  const offer = () =>
    page.evaluate(() => {
      const event = Object.assign(new Event('beforeinstallprompt'), {
        prompt: () => Promise.resolve(document.body.setAttribute('data-prompted', '')),
      });
      dispatchEvent(event);
    });
  await offer();
  await page.getByRole('button', { name: 'Instalar' }).click();
  await expect(page.locator('body[data-prompted]')).toBeAttached();

  await page.reload();
  await expect(page.getByText('Nada por aqui ainda')).toBeVisible();
  await offer();
  await expect(page.getByText(notice)).toBeHidden();
});

test.describe('no iPhone', () => {
  test.use({ userAgent: devices['iPhone 15'].userAgent });

  test('o aviso mostra os passos', async ({ page }) => {
    await setUpOwner(page);
    await page.getByRole('button', { name: 'Ver como' }).click();
    const steps = page.getByRole('dialog', { name: 'Instalar o LARGO' });
    await expect(steps.getByText('Escolha “Adicionar à Tela de Início”.')).toBeVisible();
    expect(await findViolations(page)).toEqual([]);

    await steps.getByRole('button', { name: 'Entendi' }).click();
    await expect(steps).toBeHidden();
  });
});
