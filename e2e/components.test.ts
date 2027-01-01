import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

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

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(violations).toEqual([]);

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
  }
});

test('o erro de um campo é lido junto com ele', async ({ page }) => {
  await page.goto('/components');

  await expect(page.getByLabel('E-mail inválido')).toHaveAccessibleDescription(
    'Digite um e-mail válido.',
  );
});
