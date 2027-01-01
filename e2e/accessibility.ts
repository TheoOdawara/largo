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
