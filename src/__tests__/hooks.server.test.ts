import type { RequestEvent } from '@sveltejs/kit';
import { expect, test, vi } from 'vitest';
import { DatabaseUnavailableError } from '#lib/server/database/errors.ts';
import { handle, handleError } from '../hooks.server.ts';

/** Faz o caminho do SvelteKit: a rota lança, o handleError recebe e o handle responde. */
function request(error: unknown) {
  vi.spyOn(console, 'error').mockReturnValue();
  const event = { url: new URL('http://largo/api/health'), locals: {} } as RequestEvent;

  return handle({
    event,
    resolve: async () => {
      const body = await handleError({ kind: 'unknown', error, event });
      return Response.json(body, { status: body?.status });
    },
  });
}

test('uma falha prevista responde no formato da RFC 9457, sem a causa', async () => {
  const response = await request(new DatabaseUnavailableError({ cause: new Error('10.0.0.1') }));

  expect(response.status).toBe(503);
  expect(response.headers.get('content-type')).toBe('application/problem+json');
  expect(await response.json()).toEqual({
    type: 'urn:largo:problem:database-unavailable',
    title: 'Banco fora do ar',
    status: 503,
    detail: 'O banco não respondeu. Tente de novo em alguns instantes.',
    instance: '/api/health',
    code: 'database_unavailable',
  });
});

test('uma falha inesperada vira erro interno e não mostra a mensagem original', async () => {
  const response = await request(new Error('senha do banco'));

  expect(response.status).toBe(500);
  expect(await response.text()).not.toContain('senha do banco');
});

test('um método recusado pelo SvelteKit também segue a RFC 9457 e mantém o Allow', async () => {
  const event = { url: new URL('http://largo/api/health'), locals: {} } as RequestEvent;
  const refused = new Response('POST method not allowed', {
    status: 405,
    headers: { allow: 'GET, HEAD' },
  });

  const response = await handle({ event, resolve: () => Promise.resolve(refused) });

  expect(response.status).toBe(405);
  expect(response.headers.get('allow')).toBe('GET, HEAD');
  expect(await response.json()).toMatchObject({ code: 'method_not_allowed' });
});
