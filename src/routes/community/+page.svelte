<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import ArticleList from '$lib/components/ArticleList.svelte';
	import { Dialog } from 'bits-ui';
	import { Tooltip } from 'bits-ui';
	import { fade } from 'svelte/transition';
	import { Query } from 'appwrite';
	import { tablesDB } from '$lib';
	import { DATABASE_ID, ARTICLES_TABLE_ID } from '$lib/appwrite';
	import { queryCache } from '$lib/cache';
	import { onMount, onDestroy } from 'svelte';

	let articles = $state<any[]>([]);
	let loading = $state(false);
	let fetching = $state(false);
	let open = $state(false);
	let url = $state('');

	onMount(async () => {
		const queries = [
			Query.select(['*']),
			Query.equal('feed_type', 'community'),
			Query.orderDesc('$createdAt')
		];
		const cacheKey = queryCache.generateKey(DATABASE_ID, ARTICLES_TABLE_ID, queries);

		// Try to get from cache first
		const cachedData = queryCache.get(cacheKey);
		if (cachedData) {
			articles = (cachedData as { rows: any[] }).rows;
			loading = false;
			return;
		}

		try {
			const res = await tablesDB.listRows({
				databaseId: DATABASE_ID,
				tableId: ARTICLES_TABLE_ID,
				queries
			});

			// Cache the result for 5 minutes
			queryCache.set(cacheKey, res, 5);
			articles = res.rows;
		} catch (error) {
			console.error('Error fetching articles:', error);
		} finally {
			loading = false;
		}
	});
	const handleFetchArticle = async () => {
		fetching = true;

		const handler = (event: BeforeUnloadEvent) => {
			if (url.trim() !== '') {
				event.preventDefault();
				event.returnValue = '';
				return '';
			}
		};
		window.addEventListener('beforeunload', handler);
		onDestroy(() => {
			window.removeEventListener('beforeunload', handler);
		});
	};
</script>

<Header />

<ArticleList {articles} {loading} />
{#if articles.length === 0}
	<div
		class="mx-auto flex max-w-xs flex-col items-center justify-center py-40 lg:max-w-full"
		in:fade
	>
		<!-- <img src="/community.svg" alt="Community" class="mb-6 h-32 w-32" /> -->
		<p class="mb-4 text-gray-400">No community articles available at the moment.</p>
		<button
			class="cursor-pointer hover:underline hover:decoration-wavy"
			onclick={() => {
				open = true;
			}}>Add article from a source</button
		>
	</div>
{/if}
{#if open}
	<Dialog.Root bind:open>
		<Dialog.Portal>
			<Dialog.Overlay class="fixed inset-0 z-50 bg-black/80" />
			<Dialog.Content
				class="shadow-popover fixed top-1/2 left-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-lg border border-orange-600 bg-black px-12 py-5"
			>
				<Dialog.Title class="text-accent mb-2 px-4 pb-4 text-center text-xl font-bold"
					>Add Article from Source</Dialog.Title
				>
				<Dialog.Description class="text-muted mb-4 text-left text-slate-300">
					Add an article from a supported source by providing the URL below.
				</Dialog.Description>

				<div class="mb-4">
					<label for="article-url" class="mb-2 block text-sm font-medium text-slate-300">
						Article URL

						<Tooltip.Provider>
							<Tooltip.Root delayDuration={200}>
								<Tooltip.Trigger
									class="mx-auto inline-block cursor-pointer rounded-full bg-slate-700 px-1 text-xs font-bold text-white hover:bg-slate-600"
								>
									<span>?</span>
								</Tooltip.Trigger>
								<Tooltip.Content sideOffset={6}>
									<div class="max-w-3xs rounded bg-slate-800 p-3 text-sm text-slate-300 shadow-lg">
										Supported sources: Medium, Dev.to, Hashnode, and other major blogging platforms.
										Ensure the URL is publicly accessible and contains an atom feed.
									</div>
								</Tooltip.Content>
							</Tooltip.Root>
						</Tooltip.Provider>
					</label>
					<input
						id="url"
						type="url"
						bind:value={url}
						placeholder="https://example.com/article"
						class="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200 placeholder-slate-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
					/>
				</div>

				<button
					class="w-full cursor-pointer rounded-lg bg-orange-600 px-4 py-2 font-medium text-white transition hover:bg-orange-700 active:bg-orange-600 disabled:cursor-not-allowed disabled:bg-orange-800 disabled:text-gray-400"
					type="button"
					disabled={fetching ||
						!url.trim() ||
						url.match(/^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(\/[\w-./?%&=]*)?$/) === null}
					onclick={handleFetchArticle}
				>
					{#if fetching}
						<svg
							class="mr-2 mb-1 inline-block h-5 w-5 animate-spin text-white"
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
						>
							<circle
								class="opacity-25"
								cx="12"
								cy="12"
								r="10"
								stroke="currentColor"
								stroke-width="4"
							></circle>
							<path
								class="opacity-75"
								fill="currentColor"
								d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
							></path>
						</svg>
						Loading...
					{:else}
						Fetch Article
					{/if}
				</button>
				<div class="mt-6 flex justify-end">
					<Dialog.Close
						class="text-muted hover:text-accent absolute top-3 right-3 cursor-pointer rounded-lg p-2 text-2xl transition-all duration-200 hover:bg-slate-800"
						onclick={() => (open = false)}>✕</Dialog.Close
					>
				</div>
			</Dialog.Content>
		</Dialog.Portal>
	</Dialog.Root>
{/if}
