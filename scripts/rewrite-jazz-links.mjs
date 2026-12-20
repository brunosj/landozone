#!/usr/bin/env node
/**
 * Rewrite jazz-piano markdown links for the SvelteKit app (after sync from perso).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../src/lib/data/jazz-piano');
const base = '/x/jazz-piano';
const sharedSlugs = new Set([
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

function weekFromFile(filePath, text) {
	const m = filePath.match(/week-(\d{2})/);
	if (m) return m[1];
	const fm = text.match(/^week:\s*(\d+)/m);
	if (fm) return String(fm[1]).padStart(2, '0');
	return null;
}

function rewrite(text, filePath) {
	const w = weekFromFile(filePath, text);

	let out = text;
	const annexScoresDir = `${path.sep}annexes${path.sep}scores${path.sep}`;
	const annexDir = `${path.sep}annexes${path.sep}`;
	const inAnnexScores = filePath.includes(annexScoresDir);
	const inAnnex = filePath.includes(annexDir);

	if (inAnnexScores) {
		out = out.replace(/\]\(\.\.\/index\.md\)/g, `](${base}/voicings)`);
	} else if (inAnnex) {
		out = out.replace(/\]\(index\.md\)/g, `](${base}/voicings)`);
		out = out.replace(/\]\(([a-z0-9-]+)\.md\)/g, `](${base}/voicings/$1)`);
	}

	out = out.replace(/\]\(\.\.\/\.\.\/annexes\/index\.md\)/g, `](${base}/voicings)`);
	out = out.replace(/\]\(\.\.\/annexes\/index\.md\)/g, `](${base}/voicings)`);
	out = out.replace(/\]\(annexes\/index\.md\)/g, `](${base}/voicings)`);
	out = out.replace(/\]\(\.\.\/annexes\/([a-z0-9-]+)\.md\)/g, `](${base}/voicings/$1)`);
	out = out.replace(/\]\(annexes\/([a-z0-9-]+)\.md\)/g, `](${base}/voicings/$1)`);

	out = out.replace(/\]\(\.\.\/index\.md\)/g, `](${base})`);
	out = out.replace(/\]\(index\.md\)/g, `](${base})`);
	out = out.replace(/\]\(\.\.\/baseline\.md\)/g, `](${base}/baseline)`);
	out = out.replace(/\]\(baseline\.md\)/g, `](${base}/baseline)`);
	out = out.replace(/\]\(\.\.\/travel\.md\)/g, `](${base}/travel)`);
	out = out.replace(/\]\(travel\.md\)/g, `](${base}/travel)`);
	out = out.replace(/\]\(\.\.\/lessons\/week-(\d{2})\.md\)/g, `](${base}/week/$1)`);
	out = out.replace(/\]\(lessons\/week-(\d{2})\.md\)/g, `](${base}/week/$1)`);
	const inExamplesReadme = filePath.endsWith(`${path.sep}examples${path.sep}README.md`);
	if (inExamplesReadme) {
		out = out.replace(/\]\(week-(\d{2})\.md\)/g, `](${base}/week/$1#examples)`);
	} else {
		out = out.replace(/\]\(week-(\d{2})\.md\)/g, `](${base}/week/$1)`);
	}
	out = out.replace(/\]\(\.\.\/examples\/week-(\d{2})\.md\)/g, `](${base}/week/$1#examples)`);
	out = out.replace(/\]\(examples\/week-(\d{2})\.md\)/g, `](${base}/week/$1#examples)`);
	out = out.replace(/\]\(\/x\/jazz-piano\/week\/(\d{2})\?tab=examples\)/g, `](${base}/week/$1#examples)`);
	out = out.replace(/\]\(\/x\/jazz-piano\/week\/(\d{2})\?tab=etude\)/g, `](${base}/week/$1#etude)`);
	out = out.replace(/\]\(\.\.\/shared\/([a-z0-9-]+)\.md\)/g, `](${base}#$1)`);
	out = out.replace(/\]\(shared\/([a-z0-9-]+)\.md\)/g, `](${base}#$1)`);
	// Already rewritten app links must keep working after re-sync from perso
	out = out.replace(/\]\(\/x\/jazz-piano\/ref\/([a-z0-9-]+)\)/g, `](${base}#$1)`);
	out = out.replace(/\]\(\/x\/jazz-piano#([a-z0-9-]+)\)/g, `](${base}#$1)`);

	const inShared = filePath.includes(`${path.sep}shared${path.sep}`);
	if (inShared) {
		out = out.replace(/\]\(([a-z0-9-]+)\.md\)/g, (match, slug) =>
			sharedSlugs.has(slug) ? `](${base}#${slug})` : match
		);
		out = out.replace(/\[Back to index\]\((?:\.\.\/index\.md|\/x\/jazz-piano)\)/g, `[Back to top](${base})`);
	}

	out = out.replace(/\]\(\.\.\/examples\/scores\/[^)]+\.abc\)/g, () =>
		w ? `](${base}/week/${w}#etude)` : `](${base})`
	);
	out = out.replace(/\]\(scores\/[^)]+\.abc\)/g, () =>
		w ? `](${base}/week/${w}#etude)` : `](${base})`
	);

	out = out.replace(/\]\(\.\.\/examples\/README\.md\)/g, `](${base})`);
	out = out.replace(/\]\(examples\/README\.md\)/g, `](${base})`);
	out = out.replace(/\]\(\.\.\/examples\/scores\/README\.md\)/g, `](${base})`);
	out = out.replace(/\]\(scores\/README\.md\)/g, `](${base})`);
	out = out.replace(/\]\(\.\.\/README\.md\)/g, `](${base})`);

	// "Written examples" line: keep single examples tab link
	out = out.replace(
		/\*\*Written examples:\*\* \[Week (\d+) notes\]\([^)]+\)( · \*\*Staff etude:\*\* \[[^\]]+\]\([^)]+\))?/g,
		(_match, n, etudePart) => {
			const nn = String(n).padStart(2, '0');
			let line = `**Written examples:** [Week ${n} notes](${base}/week/${nn}#examples)`;
			if (etudePart) {
				line += ` · **Staff etude:** [notation](${base}/week/${nn}#etude)`;
			}
			return line;
		}
	);

	return out;
}

function processFile(p) {
	if (!p.endsWith('.md')) return;
	if (p === path.join(root, 'index.md')) return; // web index kept manually
	const raw = fs.readFileSync(p, 'utf8');
	const next = rewrite(raw, p);
	if (next !== raw) {
		fs.writeFileSync(p, next);
		console.log('rewrote', path.relative(root, p));
	}
}

function walk(dir) {
	for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, name.name);
		if (name.isDirectory()) {
			walk(p);
			continue;
		}
		processFile(p);
	}
}

walk(root);
console.log('done');