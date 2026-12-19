<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import AbcScore from '$lib/components/JazzPiano/AbcScore.svelte';

	let { data } = $props();

	const weekPath = $derived(page.url.pathname);
	const hash = $derived(page.url.hash.replace('#', ''));

	const practiceDays = [1, 2, 3, 4, 5, 6, 7] as const;

	function anchor(id: string) {
		return `${weekPath}#${id}`;
	}

	onMount(() => {
		const tab = page.url.searchParams.get('tab');
		if (tab === 'examples' || tab === 'etude' || tab === 'lesson') {
			const target = tab === 'lesson' ? '#lesson' : `#${tab}`;
			goto(`${weekPath}${target}`, { replaceState: true, noScroll: true });
			queueMicrotask(() => document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' }));
			return;
		}
		if (page.url.hash) {
			queueMicrotask(() =>
				document.querySelector(page.url.hash)?.scrollIntoView({ behavior: 'smooth' })
			);
		}
	});
</script>

<header class="week-header">
	<h1 class="title">Week {data.meta.week}</h1>
	<p class="subtitle">{data.meta.title}</p>
	<nav class="section-jump" aria-label="Jump to section">
		<a href={anchor('lesson')} class:active={hash === 'lesson' || hash === ''}>Lesson</a>
		<a href={anchor('examples')} class:active={hash === 'examples'}>Examples</a>
		{#if data.scores.length}
			<a href={anchor('etude')} class:active={hash === 'etude'}>Notation</a>
		{/if}
	</nav>
	<nav class="day-jump" aria-label="Jump to practice day">
		<span class="day-jump-label">Days</span>
		{#each practiceDays as d (d)}
			<a href={anchor(`day-${d}`)} class:active={hash === `day-${d}`}>{d}</a>
		{/each}
	</nav>
</header>

<section id="lesson" class="week-section week-lesson">
	<article class="markdown jazz-md">
		<data.lesson />
	</article>
</section>

<section id="examples" class="week-section week-examples">
	<h2 class="section-heading">Written examples</h2>
	<article class="markdown jazz-md">
		<data.examples />
	</article>
</section>

{#if data.scores.length}
	<section id="etude" class="week-section week-etude">
		<h2 class="section-heading">Staff notation</h2>
		<p class="section-hint">Tap Play when controls appear (mobile browsers need one tap to allow sound).</p>
		{#each data.scores as score (score.id)}
			<div class="score-block" id="score-{score.id}">
				<h3 class="score-title">{score.title}</h3>
				<AbcScore abc={score.abc} />
			</div>
		{/each}
	</section>
{/if}

<nav class="pager">
	{#if data.prev}
		<a href={data.prev}>← Previous week</a>
	{:else}
		<span></span>
	{/if}
	{#if data.next}
		<a href={data.next}>Next week →</a>
	{/if}
</nav>

<style>
	.week-header {
		margin-bottom: 0.5rem;
	}

	.title {
		font-size: 1.25rem;
		margin: 0 0 0.25rem;
		color: var(--color-primary);
	}

	.subtitle {
		margin: 0 0 0.75rem;
		color: var(--color-lightgray);
		font-size: 1rem;
		line-height: 1.4;
	}

	.section-jump {
		position: sticky;
		top: 7.25rem;
		z-index: 15;
		display: flex;
		gap: 0.4rem;
		flex-wrap: wrap;
		margin: 0 0 1.25rem;
		padding: 0.5rem 0;
		background: linear-gradient(var(--color-black) 70%, transparent);
	}

	.section-jump a {
		padding: 0.4rem 0.7rem;
		border-radius: 8px;
		text-decoration: none;
		font-size: 0.85rem;
		color: var(--color-lightgray);
		border: 1px solid var(--color-gray);
		-webkit-tap-highlight-color: transparent;
	}

	.section-jump a.active,
	.section-jump a:hover {
		background: var(--color-primary);
		color: var(--color-black);
		border-color: var(--color-primary);
	}

	.day-jump {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem;
		margin: 0 0 1rem;
	}

	.day-jump-label {
		font-size: 0.75rem;
		font-family: 'IBM Plex Mono', monospace;
		color: var(--color-lightgray);
		margin-right: 0.15rem;
	}

	.day-jump a {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 1.65rem;
		height: 1.65rem;
		padding: 0 0.35rem;
		border-radius: 6px;
		font-size: 0.8rem;
		font-family: 'IBM Plex Mono', monospace;
		text-decoration: none;
		color: var(--color-lightgray);
		border: 1px solid var(--color-gray);
		-webkit-tap-highlight-color: transparent;
	}

	.day-jump a.active,
	.day-jump a:hover {
		background: var(--color-secondary);
		color: var(--color-black);
		border-color: var(--color-secondary);
	}

	.week-section {
		scroll-margin-top: 10.5rem;
		margin-bottom: 2.5rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--color-gray);
	}

	.week-section:last-of-type {
		border-bottom: none;
	}

	.section-heading {
		font-size: 1.05rem;
		margin: 0 0 0.85rem;
		font-weight: 600;
		color: var(--color-primary);
		font-family: 'Sora Variable', sans-serif;
	}

	.section-hint {
		font-size: 0.9rem;
		color: var(--color-lightgray);
		margin: 0 0 0.75rem;
	}

	.score-block {
		margin: 0 0 1.75rem;
		scroll-margin-top: 8.75rem;
	}

	.score-title {
		font-size: 0.95rem;
		font-weight: 600;
		margin: 0 0 0.35rem;
		color: var(--color-primary);
	}

	@media (min-width: 55em) {
		.score-block {
			scroll-margin-top: 11rem;
		}
	}

	/* Page header already shows week title; lesson MD repeats h1 */
	.week-lesson :global(.markdown > h1:first-child) {
		display: none;
	}

	/* Examples MD has its own h1; we use section-heading */
	.week-examples :global(.markdown > h1:first-child) {
		display: none;
	}

	.pager {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin: 1rem 0 2rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--color-gray);
	}

	.pager a {
		color: var(--color-primary);
		text-decoration: none;
		font-size: 0.95rem;
	}

	@media (min-width: 55em) {
		.section-jump {
			top: 7.5rem;
		}

		.week-section {
			scroll-margin-top: 11rem;
		}
	}

	@media (max-width: 54.99em) {
		.section-jump {
			top: 6.35rem;
		}

		.week-section {
			scroll-margin-top: 8.75rem;
		}
	}
</style>