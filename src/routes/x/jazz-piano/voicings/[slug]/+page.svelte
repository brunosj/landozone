<script lang="ts">
	import AbcScore from '$lib/components/JazzPiano/AbcScore.svelte';

	let { data } = $props();
</script>

<p class="back"><a href="/x/jazz-piano/voicings">← Voicing index</a></p>

<article class="markdown jazz-md">
	<data.content />
</article>

{#if data.scores.length}
	<section id="notation" class="annex-notation">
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
		<a href={data.prev.href}>← {data.prev.title}</a>
	{:else}
		<span></span>
	{/if}
	{#if data.next}
		<a href={data.next.href}>{data.next.title} →</a>
	{/if}
</nav>

<style>
	.back {
		margin-bottom: 1rem;
	}

	.back a {
		color: var(--color-primary);
	}

	.annex-notation {
		margin-top: 2rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--color-gray);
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
	}

	.score-title {
		font-size: 0.95rem;
		font-weight: 600;
		margin: 0 0 0.35rem;
		color: var(--color-primary);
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
</style>
