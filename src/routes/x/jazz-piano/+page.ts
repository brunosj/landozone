import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

const sharedModules = import.meta.glob('$lib/data/jazz-piano/shared/*.md');

const referenceSlugs = [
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
] as const;

function loadSharedDoc(slug: string) {
	const entry = Object.entries(sharedModules).find(([file]) =>
		file.replace(/\\/g, '/').endsWith(`/shared/${slug}.md`)
	);
	return entry?.[1];
}

export const load: PageLoad = async () => {
	// @ts-expect-error mdsvex compiles .md to Svelte components
	const index = await import('../../../lib/data/jazz-piano/index.md');

	const references = await Promise.all(
		referenceSlugs.map(async (slug) => {
			const loader = loadSharedDoc(slug);
			if (!loader) error(500, `Missing shared reference: ${slug}`);

			const doc = (await loader()) as { default: import('svelte').Component };
			return { slug, content: doc.default };
		})
	);

	return {
		title: 'Jazz Piano Reawakening',
		content: index.default,
		references
	};
};
