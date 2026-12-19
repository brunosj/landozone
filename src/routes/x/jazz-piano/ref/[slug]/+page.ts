import { error, redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

const knownSlugs = new Set([
	'setup',
	'block-methods',
	'success',
	'daily-operating-system',
	'key-cycle',
	'repertoire',
	'ear-training',
	'sight-reading',
	'resources',
	'phase-map',
	'self-assessment',
	'daily-checklist',
	'after-program'
]);

export const load: PageLoad = ({ params }) => {
	if (!knownSlugs.has(params.slug)) error(404, 'Reference not found');
	redirect(308, `/x/jazz-piano#${params.slug}`);
};
