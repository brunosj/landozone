<script lang="ts">
	import { enhance } from '$app/forms';

	interface Props {
		message?: string;
	}

	let { message }: Props = $props();
</script>

<section class="gate">
	<h1>Private practice area</h1>
	<p>This route is not linked from the public site. Enter your access code to continue.</p>
	{#if message}
		<p class="error" role="alert">{message}</p>
	{/if}
	<form method="POST" action="/x/jazz-piano/unlock" use:enhance>
		<label for="jazz-password">Access code</label>
		<input id="jazz-password" name="password" type="password" autocomplete="current-password" required />
		<button type="submit">Continue</button>
	</form>
</section>

<style>
	.gate {
		max-width: 28rem;
		margin: 6rem auto;
		padding: 2rem;
		border: 1px solid var(--color-gray);
		border-radius: 12px;
	}

	h1 {
		font-size: 1.5rem;
		margin-bottom: 0.75rem;
	}

	label {
		display: block;
		font-size: 0.85rem;
		margin-bottom: 0.35rem;
		color: var(--color-lightgray);
	}

	input {
		width: 100%;
		box-sizing: border-box;
		padding: 0.6rem 0.75rem;
		margin-bottom: 1rem;
		border-radius: 8px;
		border: 1px solid var(--color-gray);
		background: var(--color-gray);
		color: var(--color-white);
	}

	button {
		width: 100%;
		padding: 0.65rem;
		border: none;
		border-radius: 8px;
		background: var(--color-primary);
		color: var(--color-black);
		font-weight: 600;
		cursor: pointer;
	}

	.error {
		color: #ff8a8a;
		font-size: 0.9rem;
	}
</style>