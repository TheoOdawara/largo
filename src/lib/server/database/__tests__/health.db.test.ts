import { once } from 'node:events';
import { createServer, type AddressInfo } from 'node:net';
import { expect, inject, onTestFinished, test } from 'vitest';
import { createDatabase } from '../create-database.ts';
import { DatabaseUnavailableError } from '../errors.ts';
import { checkDatabase } from '../health.ts';

/** AuthenticationOk e ReadyForQuery, as mensagens do Postgres que abrem uma conexão. */
const CONNECTED = Buffer.from('R\0\0\0\x08\0\0\0\0Z\0\0\0\x05I', 'latin1');

test('o banco no ar passa na conferência', async () => {
  const db = createDatabase(inject('databaseUrl'));
  onTestFinished(() => db.$client.end());

  await expect(checkDatabase(db)).resolves.toBeUndefined();
});

test('um banco que conecta e não responde à consulta falha em até 3 segundos', async () => {
  const server = createServer((socket) => socket.once('data', () => socket.write(CONNECTED)));
  onTestFinished(() => void server.close());
  await once(server.listen(0, '127.0.0.1'), 'listening');
  const { port } = server.address() as AddressInfo;
  const db = createDatabase(`postgresql://postgres@127.0.0.1:${port}/postgres`);

  const start = performance.now();
  await expect(checkDatabase(db)).rejects.toThrow(DatabaseUnavailableError);

  expect(performance.now() - start).toBeLessThan(3_500);
});
