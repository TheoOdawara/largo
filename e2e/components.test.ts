import { expect, test } from '@playwright/test';
import { findViolations } from './accessibility.ts';

const widths = [360, 820, 1440, 1920];
const themes = { light: 'claro', dark: 'escuro' } as const;

for (const width of widths) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`os componentes são acessíveis e cabem em ${width} px, no ${themes[colorScheme]}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme });
      await page.goto('/components');

      expect(await findViolations(page)).toEqual([]);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  }
}

test('todo controle recebe o foco pelo teclado', async ({ page, browserName }) => {
  await page.goto('/components');
  // Sem o Alt, o Safari pula botões e links, a não ser que a pessoa mude os ajustes dele.
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  const controls = page
    .locator('a[href], button:enabled, input:enabled, select:enabled')
    .filter({ visible: true });
  const count = await controls.count();
  expect(count).toBeGreaterThan(0);

  for (let index = 0; index < count; index++) {
    await page.keyboard.press(tab);
    await expect(controls.nth(index)).toBeFocused();

    // A barra do menu fica por cima da página e não pode cobrir o controle com foco.
    // O Safari rola até um campo de texto só depois do foco.
    await expect
      .poll(() =>
        controls.nth(index).evaluate((control) => {
          const { x, y, width, height } = control.getBoundingClientRect();
          return control.contains(document.elementFromPoint(x + width / 2, y + height / 2));
        }),
      )
      .toBe(true);
  }
});

test('o menu é uma barra até 760 px e lateral a partir de 761 px', async ({ page }) => {
  await page.goto('/components');
  const menu = page.getByRole('navigation', { name: 'Menu' });
  const onlyInSide = menu.getByRole('link', { name: 'Contas a pagar' });

  await page.setViewportSize({ width: 760, height: 800 });
  await expect(menu).toHaveCount(1);
  await expect(onlyInSide).toBeHidden();

  await page.setViewportSize({ width: 761, height: 800 });
  await expect(menu).toHaveCount(1);
  await expect(onlyInSide).toBeVisible();
});

test('o erro de um campo é lido junto com ele', async ({ page }) => {
  await page.goto('/components');

  await expect(page.getByLabel('E-mail inválido')).toHaveAccessibleDescription(
    'Digite um e-mail válido.',
  );
});
