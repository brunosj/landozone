import type { TuneObject } from 'abcjs';

/** Triplet-style medium swing (abcjs: 66 ≈ 2:1 eighth feel). */
export const DEFAULT_JAZZ_SWING = 66;

/**
 * abcjs swing only affects off-beat eighths in X/4 and X/8 meters.
 * Override per tune with `%%swing 66` or `%%swing off` in the ABC header.
 */
export function resolveAbcSwing(
	tune: TuneObject,
	abc: string,
	mode: 'auto' | number | false = 'auto'
): number | undefined {
	if (mode === false) return undefined;
	if (typeof mode === 'number') {
		return mode > 50 ? mode : undefined;
	}

	const header = abc.trim().split(/\n\s*\n/, 1)[0] ?? '';
	const swingLine = header.match(/^%%\s*swing\s+(\S+)/im);
	if (swingLine) {
		const raw = swingLine[1].toLowerCase();
		if (raw === 'off' || raw === 'none' || raw === '0') return undefined;
		const n = parseFloat(raw);
		return !Number.isNaN(n) && n > 50 ? n : undefined;
	}

	const meter = tune.getMeterFraction();
	const den = meter.den ?? 4;
	const num = meter.num ?? 4;

	if (num === 3 && den === 4) return undefined;

	if (den === 4 || den === 8) return DEFAULT_JAZZ_SWING;

	return undefined;
}