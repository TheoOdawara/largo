import { expect, test } from 'vitest';
import { isExpired } from '../expiry.ts';

const now = new Date('2027-01-31T12:00:00Z');

test('a sessão vale até completar 30 dias sem uso', () => {
  expect(isExpired(new Date('2027-01-01T12:00:00Z'), now)).toBe(false);
  expect(isExpired(new Date('2027-01-01T11:59:59Z'), now)).toBe(true);
});
