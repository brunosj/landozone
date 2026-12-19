<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';

	let { data } = $props();

	onMount(() => {
		if (page.url.hash) {
			queueMicrotask(() =>
				document.querySelector(page.url.hash)?.scrollIntoView({ behavior: 'smooth' })
			);
		}
	});
</script>

<article class="markdown jazz-md">
	<data.content />
</article>

<h2 class="reference-heading">Reference</h2>

{#each data.references as ref (ref.slug)}
	<section id={ref.slug} class="ref-section">
		<article class="markdown jazz-md">
			<ref.content />
		</article>
	</section>
{/each}
