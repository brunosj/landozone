<script lang="ts">
	let { data } = $props();
</script>

<p class="back"><a href="/x/jazz-piano">← Program index</a></p>

<article class="markdown jazz-md">
	<data.content />
</article>

<style>
	.back {
		margin-bottom: 1rem;
	}

	.back a {
		color: var(--color-primary);
	}
</style>
