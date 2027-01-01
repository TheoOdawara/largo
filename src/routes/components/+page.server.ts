import { dev } from '$app/env';
import { COMPONENTS_PAGE } from '$app/env/private';
import { NotFoundError } from '#lib/server/errors/http.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
  if (!dev && !COMPONENTS_PAGE) throw new NotFoundError();
};
