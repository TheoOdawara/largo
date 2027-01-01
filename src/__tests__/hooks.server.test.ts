import type { RequestEvent } from '@sveltejs/kit';
import { stringToBase64URL } from '@supabase/ssr';
import { expect, test, vi } from 'vitest';
import { DatabaseUnavailableError } from '#lib/server/database/errors.ts';
import { handle, handleError } from '../hooks.server.ts';

vi.mock('$app/env/private', () => ({
  DATABASE_URL: 'postgresql://ninguem@127.0.0.1:1/nada',
  SUPABASE_URL: 'http://127.0.0.1:1',
  SUPABASE_SECRET_KEY: 'sb_secret_teste',
}));

function createEvent(pathname: string, cookies: Record<string, string> = {}) {
  const url = new URL(pathname, 'http://largo');

  return {
    url,
    request: new Request(url),
    route: { id: url.pathname },
    locals: {},
    cookies: {
      get: (name: string) => cookies[name],
      getAll: () => Object.entries(cookies).map(([name, value]) => ({ name, value })),
      set: vi.fn(),
    },
    getClientAddress: () => '203.0.113.7',
  } as unknown as RequestEvent;
}

/** Faz o caminho do SvelteKit: a rota lança, o handleError recebe e o handle responde. */
function request(error: unknown) {
  vi.spyOn(console, 'error').mockReturnValue();
  const event = createEvent('/api/health');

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
  const event = createEvent('/api/health');
  const refused = new Response('POST method not allowed', {
    status: 405,
    headers: { allow: 'GET, HEAD' },
  });

  const response = await handle({ event, resolve: () => Promise.resolve(refused) });

  expect(response.status).toBe(405);
  expect(response.headers.get('allow')).toBe('GET, HEAD');
  expect(await response.json()).toMatchObject({ code: 'method_not_allowed' });
});

test('sem sessão, uma rota nova da API responde 401 sem rodar', async () => {
  const resolve = vi.fn();

  const response = await handle({ event: createEvent('/api/nova'), resolve });

  expect(response.status).toBe(401);
  expect(await response.json()).toMatchObject({ code: 'unauthorized', instance: '/api/nova' });
  expect(resolve).not.toHaveBeenCalled();
});

test('sem sessão, uma tela nova leva à entrada sem rodar', async () => {
  const resolve = vi.fn();

  await expect(
    Promise.resolve(handle({ event: createEvent('/nova'), resolve })),
  ).rejects.toMatchObject({ status: 303, location: '/login' });
  expect(resolve).not.toHaveBeenCalled();
});

test('com o Supabase fora do ar, a tela leva ao aviso da entrada e mantém a sessão', async () => {
  vi.spyOn(console, 'error').mockReturnValue();
  const session = { access_token: 'a.b.c', refresh_token: 'r', expires_at: 4_000_000_000 };
  const cookies = { session: `base64-${stringToBase64URL(JSON.stringify(session))}` };
  const event = createEvent('/settings', cookies);

  await expect(Promise.resolve(handle({ event, resolve: vi.fn() }))).rejects.toMatchObject({
    location: '/login?unavailable',
  });
  expect(event.cookies.set).not.toHaveBeenCalled();

  const login = createEvent('/login?unavailable', cookies);
  await handle({ event: login, resolve: () => Promise.resolve(new Response()) });
  expect(login.locals.session).toMatchObject({ problem: { code: 'auth_unavailable' } });
});
