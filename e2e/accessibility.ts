import { AxeBuilder } from '@axe-core/playwright';
import type { Page } from '@playwright/test';

/** As falhas das WCAG 2.2, níveis A e AA, na tela como está. */
export async function findViolations(page: Page) {
  // No meio de uma transição, o contraste medido não é o da tela.
  await page.evaluate(() =>
    Promise.allSettled(
      document
        .getAnimations()
        .filter((animation) => animation instanceof CSSTransition)
        .map((animation) => animation.finished),
    ),
  );

  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return violations;
}

/** As larguras em que toda tela é conferida. */
export const widths = [360, 820, 1440, 1920];

/** Quantos pixels a página passa da largura da tela. */
export function findOverflow(page: Page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    // O clientWidth inclui o espaço da barra de rolagem, que no Linux fica reservado com um diálogo aberto.
    return root.scrollWidth - root.getBoundingClientRect().width;
  });
}
