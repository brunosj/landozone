import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	// @ts-expect-error mdsvex compiles .md to Svelte components
	const doc = await import('../../../../lib/data/jazz-piano/baseline.md');
	return {
		title: 'Baseline',
		content: doc.default
	};
};