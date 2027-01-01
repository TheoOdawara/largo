import { expect, test } from 'vitest';
import { formatToday } from '../today.ts';

test('a data segue o fuso pedido, e não o do servidor', () => {
  const date = new Date('2027-01-01T01:30:00Z');

  expect(formatToday(date, 'America/Sao_Paulo')).toBe('Quinta, 31 de dezembro');
  expect(formatToday(date, 'UTC')).toBe('Sexta, 1 de janeiro');
});
