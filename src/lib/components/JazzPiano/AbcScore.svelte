<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { browser } from '$app/environment';
	import type { SynthObjectController } from 'abcjs';
	import { resolveAbcSwing } from '$lib/jazz-piano/abc-playback';

	interface Props {
		abc: string;
		/** Show play / progress controls when the browser supports Web Audio */
		playback?: boolean;
		/** `auto`: medium swing in 4/4 (and 4/8); straight in 3/4. Number = abcjs swing %. `false` = always straight. */
		swing?: 'auto' | number | false;
	}

	let { abc, playback = true, swing = 'auto' }: Props = $props();

	let notationEl: HTMLDivElement | undefined = $state();
	let controlsEl: HTMLDivElement | undefined = $state();
	let audioReady = $state(false);
	let audioError = $state<string | null>(null);

	let synthControl: SynthObjectController | undefined;

	/** Quarter-note BPM. Scores slower than 100 play at 100; faster written tempos stay. */
	function playbackQpm(source: string): number {
		const m = source.match(/^Q:\s*(?:(\d+)\/(\d+)\s*=\s*)?(\d+)/m);
		if (!m) return 100;
		const num = m[1] ? Number(m[1]) : 1;
		const den = m[2] ? Number(m[2]) : 4;
		const bpm = Number(m[3]);
		if (!den || !bpm) return 100;
		const quarterBpm = bpm * (4 / den) * (num || 1);
		return Math.max(100, Math.round(quarterBpm));
	}

	onMount(async () => {
		if (!browser || !abc?.trim() || !notationEl) return;

		const ABCJS = await import('abcjs');
		if (playback) {
			await import('abcjs/abcjs-audio.css');
		}

		const visualObjs = ABCJS.renderAbc(notationEl, abc.trim(), {
			responsive: 'resize',
			add_classes: true
		});

		const tune = visualObjs[0];
		if (!playback || !controlsEl || !tune) return;

		if (!ABCJS.synth.supportsAudio()) {
			audioError = 'Playback needs Web Audio (try Chrome, Safari, or Firefox).';
			return;
		}

		try {
			synthControl = new ABCJS.synth.SynthController();
			synthControl.load(controlsEl, null, {
				displayPlay: true,
				displayRestart: true,
				displayProgress: true,
				displayWarp: true
			});
			const swingAmount = resolveAbcSwing(tune, abc, swing);
			await synthControl.setTune(tune, false, {
				...(swingAmount ? { swing: swingAmount } : {}),
				qpm: playbackQpm(abc),
				chordsOff: true
			});
			audioReady = true;
		} catch (err) {
			audioError = err instanceof Error ? err.message : 'Could not initialize audio.';
		}
	});

	onDestroy(() => {
		try {
			synthControl?.pause?.();
		} catch {
			/* ignore */
		}
	});
</script>

<div class="abc-score">
	{#if playback}
		<div class="abc-controls" bind:this={controlsEl} aria-label="Playback controls"></div>
		{#if audioError}
			<p class="abc-audio-msg">{audioError}</p>
		{:else if !audioReady}
			<p class="abc-audio-msg">Loading player…</p>
		{/if}
	{/if}
	<div class="abc-notation" bind:this={notationEl} aria-label="Music notation"></div>
</div>

<style>
	.abc-score {
		margin: 1.5rem 0;
		padding: 1rem;
		background-color: rgba(255, 255, 255, 0.04);
		border-radius: 12px;
		overflow-x: auto;
	}

	.abc-controls {
		margin-bottom: 0.75rem;
		min-height: 2.25rem;
	}

	.abc-controls :global(.abcjs-inline-audio) {
		max-width: 100%;
	}

	.abc-audio-msg {
		font-size: 0.85rem;
		color: var(--color-lightgray);
		margin: 0 0 0.75rem;
	}

	.abc-notation :global(svg) {
		max-width: 100%;
		height: auto;
	}
</style>