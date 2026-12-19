import { env } from '$env/dynamic/private';
import { getJazzCurriculum } from '$lib/jazz-piano/curriculum';

export const load = ({ cookies }) => {
	const secret = env.JAZZ_PRACTICE_SECRET?.trim();
	const needsAuth = Boolean(secret);
	const authorized = !needsAuth || cookies.get('jazz_practice') === secret;

	return {
		authorized,
		needsAuth,
		curriculum: getJazzCurriculum()
	};
};