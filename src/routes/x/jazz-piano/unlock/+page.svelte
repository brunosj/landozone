<script lang="ts">
	import UnlockGate from '$lib/components/JazzPiano/UnlockGate.svelte';
	import SEO from '$lib/components/SEO/SEO.svelte';

	let { form } = $props();
</script>

<SEO title="Unlock | landozone" description="Private practice area." />

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="wrap">
	<UnlockGate message={form?.message} />
</div>

<style>
	.wrap {
		max-width: 72rem;
		margin: 5.5rem auto;
		padding: 0 1rem;
	}
</style>