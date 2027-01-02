import { fail, redirect } from '@sveltejs/kit';
import { codeForm, fieldErrors, passwordForm, wrongCode } from '#lib/access/schema.ts';
import { callAuth } from '#lib/access/server/auth-client.ts';
import { verifyCode } from '#lib/access/server/authenticator.ts';
import { failWithProblem } from '#lib/access/server/form-problem.ts';
import { hasOwner } from '#lib/access/server/owner.ts';
import { db } from '#lib/server/database/index.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { session } }) => {
  if (session.state === 'unknown') throw session.problem;
  if (session.state === 'complete') redirect(303, '/');
  if (!(await hasOwner(db))) redirect(303, '/setup');

  return { step: session.state === 'password-only' ? 'code' : 'password' } as const;
};

export const actions: Actions = {
  async password({ request, locals: { auth } }) {
    const form = Object.fromEntries(await request.formData());
    const typed = { email: typeof form.email === 'string' ? form.email : '' };
    const { data: credentials, error: invalid } = passwordForm.safeParse(form);
    if (invalid) return fail(400, { ...typed, errors: fieldErrors(invalid) });
    // A senha sozinha não continua um primeiro acesso incompleto.
    if (!(await hasOwner(db))) redirect(303, '/setup');

    try {
      const { data, error } = await callAuth(auth, auth.signInWithPassword(credentials));
      if (error) return fail(400, { ...typed, message: 'E-mail ou senha incorretos.' });

      const isOwner = data.user.factors?.some(({ status }) => status === 'verified');
      if (!isOwner) {
        await callAuth(auth, auth.signOut({ scope: 'local' }));
        return fail(400, { ...typed, message: 'E-mail ou senha incorretos.' });
      }
    } catch (error) {
      const failure = failWithProblem(error);
      return fail(failure.status, { ...typed, ...failure.data });
    }

    redirect(303, '/login');
  },

  async code({ request, locals: { auth, session } }) {
    if (session.state !== 'password-only') redirect(303, '/login');

    const { data, error: invalid } = codeForm.safeParse(
      Object.fromEntries(await request.formData()),
    );
    if (invalid) return fail(400, { errors: fieldErrors(invalid) });

    try {
      const right = await verifyCode(auth, data.code);
      if (!right) return fail(400, { errors: wrongCode });
    } catch (error) {
      return failWithProblem(error);
    }

    redirect(303, '/');
  },

  async back({ locals: { auth } }) {
    try {
      await callAuth(auth, auth.signOut({ scope: 'local' }));
    } catch (error) {
      return failWithProblem(error);
    }

    redirect(303, '/login');
  },
};
