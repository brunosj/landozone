import { error } from '@sveltejs/kit';
import { getVoicingAnnex, VOICING_ANNEXES } from '$lib/jazz-piano/voicings';
import type { PageLoad } from './$types';

const annexModules = import.meta.glob('$lib/data/jazz-piano/annexes/*.md');
const scoreModules = import.meta.glob('$lib/data/jazz-piano/annexes/scores/*.abc', {
	query: '?raw',
	import: 'default'
});

function loadAnnexDoc(slug: string) {
	const entry = Object.entries(annexModules).find(([file]) =>
		file.replace(/\\/g, '/').endsWith(`/annexes/${slug}.md`)
	);
	return entry?.[1];
}

export const load: PageLoad = async ({ params }) => {
	const annex = getVoicingAnnex(params.slug);
	const loader = annex ? loadAnnexDoc(annex.slug) : undefined;
	if (!annex || !loader) error(404, 'Voicing annex not found');

	const doc = (await loader()) as { default: import('svelte').Component };

	const scores = await Promise.all(
		annex.scores.map(async (file) => {
			const entry = Object.entries(scoreModules).find(([path]) =>
				path.replace(/\\/g, '/').endsWith(`/scores/${file}`)
			);
			if (!entry) error(404, `Score not found: ${file}`);
			const abc = (await entry[1]()) as string;
			const title = abc.match(/^T:\s*(.+)$/m)?.[1]?.trim() ?? file;
			return { id: file, title, abc };
		})
	);

	const index = VOICING_ANNEXES.findIndex((item) => item.slug === annex.slug);
	const prev = index > 0 ? VOICING_ANNEXES[index - 1] : null;
	const next = index < VOICING_ANNEXES.length - 1 ? VOICING_ANNEXES[index + 1] : null;

	return {
		title: annex.title,
		content: doc.default,
		scores,
		prev: prev ? { href: `/x/jazz-piano/voicings/${prev.slug}`, title: prev.title } : null,
		next: next ? { href: `/x/jazz-piano/voicings/${next.slug}`, title: next.title } : null
	};
};
