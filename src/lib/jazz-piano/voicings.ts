export type VoicingAnnex = {
	slug: string;
	title: string;
	scores: string[];
};

export const VOICING_ANNEXES: VoicingAnnex[] = [
	{
		slug: 'shells',
		title: 'Shells and guide tones',
		scores: ['shells-guide-tones-c.abc', 'shells-three-note-c.abc', 'shells-three-note-f.abc']
	},
	{
		slug: 'stacked',
		title: 'Stacked voicings',
		scores: ['stacked-close-c.abc', 'stacked-voiceled-c.abc']
	},
	{
		slug: 'rootless',
		title: 'Rootless A and B',
		scores: ['rootless-a-c.abc', 'rootless-b-c.abc', 'rootless-a-b-c.abc']
	},
	{
		slug: 'drops',
		title: 'Drop 2 and drop 3',
		scores: ['drop2-c.abc', 'drop3-c.abc', 'drop2-voiceled-c.abc']
	},
	{
		slug: 'minor',
		title: 'Minor and flat 9',
		scores: ['minor-g.abc', 'minor-c.abc']
	},
	{
		slug: 'colour',
		title: 'Sus and colour',
		scores: ['colour-sus-eb.abc', 'colour-b9-eb.abc', 'colour-sharp11.abc']
	},
	{
		slug: 'upper',
		title: 'Upper structures',
		scores: ['upper-ii-c.abc', 'upper-bii-c.abc', 'upper-b9-eb.abc']
	},
	{
		slug: 'quartal',
		title: 'Quartal stacks',
		scores: ['quartal-c.abc', 'quartal-f.abc']
	},
	{
		slug: 'blocks',
		title: 'Block chords',
		scores: ['block-c.abc']
	}
];

export function getVoicingAnnex(slug: string): VoicingAnnex | undefined {
	return VOICING_ANNEXES.find((annex) => annex.slug === slug);
}
