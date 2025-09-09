<script lang="ts">
	import { Dialog } from 'bits-ui';
	let { articles } = $props();
	let selected: (typeof articles)[0] | null = $state(null);
</script>

<div class="flex w-full flex-col items-center justify-center">
	<ul class="max-w-6xl space-y-6">
		{#each articles as article}
			<!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
			<li
				class="flex cursor-pointer flex-col gap-3 rounded-xl p-8 shadow-md transition-colors duration-300 hover:bg-gray-900"
				onclick={() => (selected = article)}
				role="button"
				tabindex="0"
				onkeydown={(e) => (e.key === 'Enter' || e.key === ' ' ? (selected = article) : null)}
			>
				<span class="text-2xl font-semibold text-gray-200">{article.title}</span>
				<div class="flex flex-row gap-6 text-sm text-gray-600">
					<span>Source: {article.source}</span>
					<span>{article.createdAt}</span>
				</div>
			</li>
			<hr class="mt-6 border-gray-700" />
		{/each}
	</ul>
	{#if selected}
		<Dialog.Root bind:open={selected}>
			<Dialog.Portal>
				<Dialog.Overlay class="fixed inset-0 z-50 bg-black/80" />
				<Dialog.Content
					class="shadow-popover fixed top-1/2 left-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-black p-10"
				>
					<Dialog.Title class="text-accent mb-2 text-center text-xl font-bold"
						>{selected.title}</Dialog.Title
					>
					<Dialog.Description class="text-muted mb-4 text-center"
						>{selected.description ?? 'No description available.'}</Dialog.Description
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
							class="text-accent border-accent rounded border bg-gray-800 px-4 py-2 text-center transition hover:bg-gray-700"
							type="button">AI Summary</button
						>
					</div>
					<Dialog.Close
						class="text-muted hover:text-accent absolute top-3 right-3 text-2xl"
						onclick={() => (selected = null)}>✕</Dialog.Close
					>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	{/if}
</div>
