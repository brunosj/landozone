import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const secret = env.JAZZ_PRACTICE_SECRET?.trim();
		if (!secret) {
			throw redirect(303, '/x/jazz-piano');
		}

		const form = await request.formData();
		const password = String(form.get('password') ?? '');

		if (password !== secret) {
			return fail(400, { message: 'Incorrect access code.' });
		}

		cookies.set('jazz_practice', secret, {
			path: '/x/jazz-piano',
			httpOnly: true,
			secure: !dev,
			sameSite: 'strict',
			maxAge: 60 * 60 * 24 * 400
		});

		throw redirect(303, '/x/jazz-piano');
	}
};