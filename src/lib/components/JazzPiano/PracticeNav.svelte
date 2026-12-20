<script lang="ts">
	import { page } from '$app/state';
	import type { JazzLessonMeta } from '$lib/jazz-piano/curriculum';

	interface Props {
		lessons: JazzLessonMeta[];
	}

	let { lessons }: Props = $props();

	const base = '/x/jazz-piano';

	let linksEl: HTMLUListElement | undefined = $state();

	const currentWeekId = $derived.by(() => {
		const m = page.url.pathname.match(/\/week\/(\d{2})\b/);
		return m ? `week-${m[1]}` : undefined;
	});
	const onVoicings = $derived(page.url.pathname.startsWith(`${base}/voicings`));
	const onTravel = $derived(page.url.pathname.startsWith(`${base}/travel`));

	$effect(() => {
		currentWeekId;
		const active = linksEl?.querySelector('a.active');
		if (!(active instanceof HTMLElement) || !linksEl) return;
		const left = active.offsetLeft - (linksEl.clientWidth - active.offsetWidth) / 2;
		linksEl.scrollTo({ left: Math.max(0, left), behavior: 'instant' });
	});
</script>

<nav class="practice-nav" aria-label="Jazz piano program">
	<a class="brand" href="{base}">Jazz reawakening</a>
	<ul class="links" bind:this={linksEl}>
		<li><a href="{base}/baseline">Baseline</a></li>
		<li>
			<a
				href="{base}/travel"
				class={{ active: onTravel }}
				aria-current={onTravel ? 'page' : undefined}>Travel</a
			>
		</li>
		<li>
			<a
				href="{base}/voicings"
				class={{ active: onVoicings }}
				aria-current={onVoicings ? 'page' : undefined}>Voicings</a
			>
		</li>
		{#each lessons as lesson (lesson.id)}
			<li>
				<a
					href="{base}/week/{lesson.id.replace('week-', '')}"
					class={{ active: currentWeekId === lesson.id }}
					aria-current={currentWeekId === lesson.id ? 'page' : undefined}>
					{lesson.week}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.practice-nav {
		position: sticky;
		top: 4rem;
		z-index: 20;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1rem;
		margin: 0 0 1.5rem;
		padding: 0.75rem 1rem;
		background: rgb(var(--color-blackRGB), 0.92);
		border: 1px solid var(--color-gray);
		border-radius: 12px;
		backdrop-filter: blur(8px);
	}

	.brand {
		font-family: 'Sora Variable', sans-serif;
		font-weight: 600;
		color: var(--color-primary);
		text-decoration: none;
		font-size: 0.95rem;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.links a {
		display: block;
		padding: 0.2rem 0.45rem;
		font-size: 0.8rem;
		font-family: 'IBM Plex Mono', monospace;
		text-decoration: none;
		color: var(--color-lightgray);
		border-radius: 6px;
	}

	.links a:hover,
	.links a.active {
		color: var(--color-black);
		background: var(--color-primary);
	}

	@media (max-width: 54.99em) {
		.practice-nav {
			flex-wrap: nowrap;
			gap: 0.5rem;
			padding: 0.45rem 0.65rem;
		}

		.brand {
			flex-shrink: 0;
			font-size: 0.8rem;
			white-space: nowrap;
		}

		.links {
			flex-wrap: nowrap;
			flex: 1;
			min-width: 0;
			overflow-x: auto;
			overflow-y: hidden;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: none;
		}

		.links::-webkit-scrollbar {
			display: none;
		}

		.links li {
			flex-shrink: 0;
		}
	}
</style>
