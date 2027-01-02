import '@unplugin-pwa/core/vanillajs';
import type { AuthClient } from '#lib/access/server/auth-client.ts';
import type { Session } from '#lib/access/server/session.ts';
import type { ProblemError } from '#lib/server/errors/problem.ts';

declare global {
  namespace App {
    interface Locals {
      problem?: ProblemError;
      /** Não existe nas rotas públicas de hooks.server.ts. */
      auth: AuthClient;
      /** Não existe nas rotas públicas de hooks.server.ts. */
      session: Session;
    }
  }
}

export {};
