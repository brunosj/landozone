import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

const annexModules = import.meta.glob('$lib/data/jazz-piano/annexes/*.md');

export const load: PageLoad = async () => {
	const entry = Object.entries(annexModules).find(([file]) =>
		file.replace(/\\/g, '/').endsWith('/annexes/index.md')
	);
	if (!entry) error(404, 'Voicing index not found');

	const doc = (await entry[1]()) as { default: import('svelte').Component };
	return {
		title: 'Voicing annexes',
		content: doc.default
	};
};
