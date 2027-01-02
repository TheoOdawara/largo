import { expect, test } from 'vitest';
import { dataAddress, isUsable, readAnswer } from '../screens.ts';

const now = new Date('2027-01-31T12:00:00Z');

test('a cópia abre até completar 30 dias sem contato com o servidor', () => {
  expect(isUsable('Fri, 01 Jan 2027 12:00:00 GMT', now)).toBe(true);
  expect(isUsable('Fri, 01 Jan 2027 11:59:59 GMT', now)).toBe(false);
  expect(isUsable(null, now)).toBe(false);
});

test('cada tela tem o endereço dos dados que o SvelteKit pede', () => {
  expect(dataAddress('/')).toBe('/__data.json');
  expect(dataAddress('/settings')).toBe('/settings/__data.json');
});

test('a resposta diz se trouxe a tela inteira ou se a sessão acabou', () => {
  const screen = { type: 'data', nodes: [null, { type: 'data', data: [] }] };
  expect(readAnswer(`${JSON.stringify(screen)}\n{"type":"chunk"}\n`)).toBe('screen');

  for (const location of ['/login', '/setup']) {
    expect(readAnswer(JSON.stringify({ type: 'redirect', location }))).toBe('signed-out');
  }

  for (const other of [
    // Com o login fora do ar, a sessão foi mantida.
    { type: 'redirect', location: '/login?unavailable' },
    { type: 'data', nodes: [null, { type: 'error', error: { status: 503 } }] },
    { type: 'data', nodes: [{ type: 'skip' }, { type: 'data', data: [] }] },
  ]) {
    expect(readAnswer(JSON.stringify(other))).toBe('other');
  }
  expect(readAnswer('<!doctype html>')).toBe('other');
});
