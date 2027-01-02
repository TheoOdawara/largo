import { fail, redirect } from '@sveltejs/kit';
import { SUPABASE_SECRET_KEY, SUPABASE_URL } from '$app/env/private';
import {
  authenticatorChangeForm,
  authenticatorForm,
  fieldErrors,
  passwordChangeForm,
  wrongCode,
  wrongPassword,
} from '#lib/access/schema.ts';
import { callAuth, createAuthClient } from '#lib/access/server/auth-client.ts';
import {
  describeAuthenticator,
  finishAuthenticatorChange,
  formatRegistration,
  startAuthenticatorChange,
} from '#lib/access/server/authenticator.ts';
import { failWithProblem } from '#lib/access/server/form-problem.ts';
import { changePassword, checkPassword } from '#lib/access/server/password.ts';
import type { Session } from '#lib/access/server/session.ts';
import { UnauthorizedError } from '#lib/server/errors/http.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals: { session } }) => {
  const { email, authenticatorSince } = requireOwner(session);
  return { email, authenticatorSince: formatRegistration(authenticatorSince) };
};

export const actions: Actions = {
  async changePassword({ request, locals: { auth } }) {
    const { data, error: invalid } = passwordChangeForm.safeParse(
      Object.fromEntries(await request.formData()),
    );
    if (invalid) return fail(400, { errors: fieldErrors(invalid) });

    try {
      const errors = await changePassword(auth, data);
      if (errors) return fail(400, { errors });
    } catch (error) {
      return failWithProblem(error);
    }
  },

  async startAuthenticatorChange({ request, getClientAddress, locals: { auth, session } }) {
    const { email } = requireOwner(session);
    const { data, error: invalid } = authenticatorChangeForm.safeParse(
      Object.fromEntries(await request.formData()),
    );
    if (invalid) return fail(400, { errors: fieldErrors(invalid) });

    const passwordAuth = createAuthClient({
      url: SUPABASE_URL,
      secretKey: SUPABASE_SECRET_KEY,
      ip: getClientAddress(),
    });

    try {
      const right = await checkPassword(passwordAuth, { email, password: data.password });
      if (!right) return fail(400, { errors: wrongPassword });

      const uri = await startAuthenticatorChange(auth, new Date());
      return { authenticator: describeAuthenticator(uri) };
    } catch (error) {
      return failWithProblem(error);
    }
  },

  async finishAuthenticatorChange({ request, locals: { auth } }) {
    const form = Object.fromEntries(await request.formData());
    const { data, error: invalid } = authenticatorForm.safeParse(form);
    const uri = authenticatorForm.shape.uri.safeParse(form.uri).data;
    if (!uri) redirect(303, '/settings');
    // O mesmo QR code volta à tela, porque a pessoa já pode tê-lo lido.
    const authenticator = describeAuthenticator(uri);
    if (invalid) return fail(400, { authenticator, errors: fieldErrors(invalid) });

    try {
      const right = await finishAuthenticatorChange(auth, data.code);
      if (!right) return fail(400, { authenticator, errors: wrongCode });
    } catch (error) {
      const failure = failWithProblem(error);
      return fail(failure.status, { authenticator, ...failure.data });
    }
  },

  async signOut({ locals: { auth } }) {
    const { error } = await callAuth(auth, auth.signOut({ scope: 'local' }));
    if (error) throw error;

    redirect(303, '/login');
  },

  async signOutAll({ locals: { auth } }) {
    try {
      const { error } = await callAuth(auth, auth.signOut({ scope: 'global' }));
      if (error) throw error;
    } catch (error) {
      return failWithProblem(error);
    }

    redirect(303, '/login');
  },
};

/** O hooks.server.ts já barrou quem não tem a sessão completa. Aqui, o TypeScript fica sabendo. */
function requireOwner(session: Session) {
  if (session.state !== 'complete') throw new UnauthorizedError();
  return session;
}
