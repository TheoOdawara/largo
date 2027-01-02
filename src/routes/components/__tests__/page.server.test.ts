import { expect, test, vi } from 'vitest';
import { NotFoundError } from '#lib/server/errors/http.ts';
import { load } from '../+page.server.ts';

const environment = vi.hoisted(() => ({ COMPONENTS_PAGE: false }));
vi.mock('$app/env', () => ({ dev: false }));
vi.mock('$app/env/private', () => environment);

type LoadEvent = Parameters<typeof load>[0];

test('sem COMPONENTS_PAGE, a página de componentes responde 404', () => {
  environment.COMPONENTS_PAGE = false;

  expect(() => load({} as LoadEvent)).toThrow(NotFoundError);
});

test('com COMPONENTS_PAGE, a página de componentes abre', () => {
  environment.COMPONENTS_PAGE = true;

  expect(() => load({} as LoadEvent)).not.toThrow();
});
