<script lang="ts">
	import ai from '$lib/assets/ai.svg';
	import { Dialog } from 'bits-ui';
	let { articles, loading = false } = $props();
	let selected: (typeof articles)[0] | null = $state(null);
	import { fade } from 'svelte/transition';
</script>

<div class="mx-auto mb-8 flex w-full flex-col px-4" transition:fade>
	{#if loading}
		<div class="flex flex-col items-center justify-center py-32">
			<div class="border-accent mb-4 h-12 w-12 animate-spin rounded-full border-b-2"></div>
			<p class="text-gray-400">Loading articles...</p>
		</div>
	{:else}
		<ul class="w-full space-y-6">
			{#each articles as article}
				<!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
				<li
					class="flex cursor-pointer flex-col gap-3 rounded-xl p-8 shadow-md transition-colors duration-300 hover:bg-gray-900"
					onclick={() => (selected = article)}
					role="button"
					tabindex="0"
					onkeydown={(e) => (e.key === 'Enter' || e.key === ' ' ? (selected = article) : null)}
				>
					<span class="text-2xl font-semibold text-gray-200">{@html article.title}</span>
					<div class="flex flex-row gap-6 text-sm text-gray-600">
						<span>Source: {article.source}</span>
						<span>{(article.createdAt ?? article.published_date)?.split('T')[0]}</span>
					</div>
				</li>
				<hr class="mt-6 border-gray-700" />
			{/each}
		</ul>
	{/if}
	{#if selected}
		<Dialog.Root bind:open={selected}>
			<Dialog.Portal>
				<Dialog.Overlay class="fixed inset-0 z-50 bg-black/80" />
				<Dialog.Content
					class="shadow-popover fixed top-1/2 left-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-lg border border-orange-600 bg-black px-12 py-5"
				>
					<Dialog.Title class="text-accent mb-2 px-4 pb-4 text-center text-xl font-bold"
						>{@html selected.title}</Dialog.Title
					>
					<Dialog.Description class="text-muted mb-4 text-left text-slate-300"
						>{@html selected.description ?? selected.summary}</Dialog.Description
					>
					<div class="mt-6 flex flex-col gap-3">
						{#if selected.url}
							<a
								class="bg-accent rounded border border-orange-500 px-4 py-2 text-center font-bold text-orange-500 transition hover:bg-orange-500 hover:text-white"
								href={selected.url}
								target="_blank"
								rel="noopener">Read Original Article</a
							>
						{/if}
						<button
							class="border-accent rounded border border-orange-500 px-4 py-2 text-center font-bold text-orange-500 transition hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed"
							type="button"
							disabled
						>
							<img src={ai} alt="AI Icon" class="color-orange-500 inline-block h-4 w-4" />
							AI Summary (Coming soon)
						</button>
					</div>
					<Dialog.Close
						class="text-muted hover:text-accent absolute top-3 right-3 cursor-pointer rounded-lg p-2 text-2xl transition-all duration-200 hover:bg-slate-800"
						onclick={() => (selected = null)}>✕</Dialog.Close
					>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	{/if}
</div>
