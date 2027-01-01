import { createHash, timingSafeEqual } from 'node:crypto';
import { fail, redirect } from '@sveltejs/kit';
import { SETUP_CODE } from '$app/env/private';
import {
  accountForm,
  authenticatorForm,
  fieldErrors,
  wrongCode,
  wrongSetupCode,
} from '#lib/access/schema.ts';
import { verifyCode } from '#lib/access/server/authenticator.ts';
import { failWithProblem } from '#lib/access/server/form-problem.ts';
import { createOwner, hasOwner } from '#lib/access/server/owner.ts';
import { drawQrCode } from '#lib/access/server/qr-code.ts';
import { db } from '#lib/server/database/index.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { session } }) => {
  if (session.state === 'unknown') throw session.problem;
  if (session.state === 'complete') redirect(303, '/');
  if (await hasOwner(db)) redirect(303, '/login');
};

export const actions: Actions = {
  async account({ request, locals: { auth } }) {
    if (await hasOwner(db)) redirect(303, '/login');

    const form = Object.fromEntries(await request.formData());
    const typed = { email: typeof form.email === 'string' ? form.email : '' };
    const { data: account, error: invalid } = accountForm.safeParse(form);
    if (invalid) return fail(400, { ...typed, errors: fieldErrors(invalid) });
    if (!isSetupCode(account.setupCode)) {
      return fail(400, { ...typed, errors: wrongSetupCode });
    }

    try {
      const { email, password } = account;
      return { authenticator: describeAuthenticator(await createOwner(auth, { email, password })) };
    } catch (error) {
      const failure = failWithProblem(error);
      return fail(failure.status, { ...typed, ...failure.data });
    }
  },

  async authenticator({ request, locals: { auth, session } }) {
    if (await hasOwner(db)) redirect(303, '/login');
    if (session.state !== 'password-only') redirect(303, '/setup');

    const form = Object.fromEntries(await request.formData());
    const { data, error: invalid } = authenticatorForm.safeParse(form);
    const uri = authenticatorForm.shape.uri.safeParse(form.uri).data;
    if (!uri) redirect(303, '/setup');
    // O mesmo QR code volta à tela, porque a pessoa já pode tê-lo lido.
    const authenticator = describeAuthenticator(uri);
    if (invalid) return fail(400, { authenticator, errors: fieldErrors(invalid) });

    try {
      const right = await verifyCode(auth, data.code);
      if (!right) return fail(400, { authenticator, errors: wrongCode });
    } catch (error) {
      const failure = failWithProblem(error);
      return fail(failure.status, { authenticator, ...failure.data });
    }

    redirect(303, '/');
  },
};

/** Compara os resumos, que têm sempre o mesmo tamanho, sem revelar pelo tempo onde o código difere. */
function isSetupCode(typed: string): boolean {
  const digest = (text: string) => createHash('sha256').update(text).digest();
  return timingSafeEqual(digest(typed), digest(SETUP_CODE));
}

function describeAuthenticator(uri: string) {
  const key = new URL(uri).searchParams.get('secret') ?? '';
  return { uri, key, qrCode: drawQrCode(uri) };
}
