import curriculum from '$lib/data/jazz-piano/curriculum.json';

export type JazzLessonMeta = {
	week: number;
	id: string;
	slug: string;
	title: string;
	phase: number;
	cycle: string;
	path: string;
	prev: string | null;
	next: string | null;
	examples: string;
	etude: string | null;
};

export type JazzCurriculum = {
	program: string;
	title: string;
	weeks: number;
	index: string;
	baseline: { id: string; path: string; next: string };
	shared: Record<string, string>;
	lessons: JazzLessonMeta[];
};

const data = curriculum as JazzCurriculum;

export function getJazzCurriculum(): JazzCurriculum {
	return data;
}

export function getJazzLesson(weekId: string): JazzLessonMeta | undefined {
	return data.lessons.find((l) => l.id === weekId);
}

/** Shared doc key from curriculum.shared (e.g. `dailyOperatingSystem`) or filename slug. */
export function resolveSharedDocPath(slug: string): string | undefined {
	const shared = data.shared;
	if (slug in shared) {
		return shared[slug as keyof typeof shared];
	}
	const byFile = Object.values(shared).find((p) => p.endsWith(`/${slug}.md`) || p.endsWith(`/${slug}`));
	return byFile;
}