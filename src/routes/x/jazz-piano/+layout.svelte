<script lang="ts">
	import '../../../styles/jazz-piano.css';
	import { page } from '$app/state';
	import PracticeNav from '$lib/components/JazzPiano/PracticeNav.svelte';
	import UnlockGate from '$lib/components/JazzPiano/UnlockGate.svelte';
	import SEO from '$lib/components/SEO/SEO.svelte';

	let { data, children } = $props();

	const isUnlockRoute = $derived(page.url.pathname.includes('/x/jazz-piano/unlock'));
</script>

<SEO title="Practice | landozone" description="Private jazz piano practice program." />

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if data.authorized || isUnlockRoute}
	<div class="jazz-shell">
		{#if data.authorized && !isUnlockRoute}
			<PracticeNav lessons={data.curriculum.lessons} />
		{/if}
		<div class="jazz-content">
			{@render children?.()}
		</div>
	</div>
{:else}
	<UnlockGate />
{/if}

<style>
	:global(html:has(.jazz-shell)) {
		scroll-behavior: smooth;
		scroll-padding-top: 9rem;
	}

	.jazz-shell {
		width: 100%;
		max-width: 72rem;
		margin: 5.5rem auto 3rem;
		padding: 0 1rem;
		box-sizing: border-box;
	}

	.jazz-content {
		width: 100%;
	}

	@media (min-width: 55em) {
		.jazz-shell {
			padding: 0 1.5rem;
		}
	}
</style>