import { once } from 'node:events';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { stringToBase64URL } from '@supabase/ssr';
import type { Cookies } from '@sveltejs/kit';
import { expect, onTestFinished, test, vi } from 'vitest';
import { callAuth, createAuthClient, SESSION_COOKIE } from '../auth-client.ts';
import { AuthUnavailableError, TooManyAttemptsError } from '../errors.ts';

/** Um Supabase Auth falso, que responde como o teste mandar. */
async function fakeSupabase(respond: (request: IncomingMessage, response: ServerResponse) => void) {
  const server = createServer(respond);
  onTestFinished(() => {
    server.closeAllConnections();
    server.close();
  });
  await once(server.listen(0, '127.0.0.1'), 'listening');

  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

function connect(url: string, stored: Record<string, string> = {}) {
  const set = vi.fn();
  const cookies = {
    getAll: () => Object.entries(stored).map(([name, value]) => ({ name, value })),
    set,
  } as unknown as Cookies;

  return {
    auth: createAuthClient({ url, secretKey: 'sb_secret_x', ip: '203.0.113.7', cookies }),
    set,
  };
}

/** O cookie de uma sessão cujo token de acesso já venceu. */
function expiredSession() {
  const session = { access_token: 'a.b.c', refresh_token: 'r', expires_at: 1, user: { id: 'x' } };
  return { [SESSION_COOKIE]: `base64-${stringToBase64URL(JSON.stringify(session))}` };
}

const credentials = { email: 'dono@exemplo.com', password: 'uma senha qualquer' };

test('o limite de tentativas vira uma falha prevista, e o Supabase recebe o IP de quem tentou', async () => {
  let ip: unknown;
  const url = await fakeSupabase((request, response) => {
    ip = request.headers['sb-forwarded-for'];
    response.writeHead(429, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ code: 'over_request_rate_limit', message: 'x' }));
  });
  const { auth } = connect(url);

  await expect(callAuth(auth, auth.signInWithPassword(credentials))).rejects.toThrow(
    TooManyAttemptsError,
  );
  expect(ip).toBe('203.0.113.7');
});

test.each([
  ['fora do ar', (response: ServerResponse) => response.writeHead(503).end()],
  ['no limite de pedidos', (response: ServerResponse) => response.writeHead(429).end('{}')],
  ['sem responder', () => undefined],
])(
  'com o Supabase %s, a renovação desiste em 5 segundos e mantém a sessão',
  { concurrent: true, timeout: 8_000 },
  async (_case, respond) => {
    const url = await fakeSupabase((_request, response) => void respond(response));
    const { auth, set } = connect(url, expiredSession());

    const start = performance.now();
    await expect(callAuth(auth, auth.getUser())).rejects.toThrow(AuthUnavailableError);

    expect(performance.now() - start).toBeLessThan(5_500);
    expect(set).not.toHaveBeenCalled();
  },
);
