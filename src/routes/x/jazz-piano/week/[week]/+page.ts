import { error } from '@sveltejs/kit';
import { getJazzLesson } from '$lib/jazz-piano/curriculum';
import type { PageLoad } from './$types';

const etudeModules = import.meta.glob('$lib/data/jazz-piano/examples/scores/*.abc', {
	query: '?raw',
	import: 'default'
});

export const load: PageLoad = async ({ params }) => {
	const week = params.week;
	if (!/^\d{2}$/.test(week)) error(404, 'Invalid week');

	const meta = getJazzLesson(`week-${week}`);
	if (!meta) error(404, 'Week not found');

	const [lesson, examples] = await Promise.all([
		import(`$lib/data/jazz-piano/lessons/week-${week}.md`),
		import(`$lib/data/jazz-piano/examples/week-${week}.md`)
	]);

	const primaryName = meta.etude?.split('/').pop() ?? null;
	const weekScores = Object.entries(etudeModules)
		.filter(([path]) => path.replace(/\\/g, '/').includes(`/scores/week-${week}-`))
		.sort(([a], [b]) => {
			if (primaryName && a.endsWith(primaryName)) return -1;
			if (primaryName && b.endsWith(primaryName)) return 1;
			return a.localeCompare(b);
		});

	const scores = await Promise.all(
		weekScores.map(async ([path, load]) => {
			const abc = (await load()) as string;
			const title = abc.match(/^T:\s*(.+)$/m)?.[1]?.trim() ?? path.split('/').pop() ?? 'Score';
			return { id: path.split('/').pop()!, title, abc };
		})
	);

	const prev = meta.prev === 'baseline' ? '/x/jazz-piano/baseline' : meta.prev ? `/x/jazz-piano/week/${meta.prev.replace('week-', '')}` : null;
	const next = meta.next ? `/x/jazz-piano/week/${meta.next.replace('week-', '')}` : null;

	return {
		meta,
		lesson: lesson.default,
		examples: examples.default,
		scores,
		prev,
		next,
		weekId: meta.id
	};
};