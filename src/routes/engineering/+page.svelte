<script lang="ts">
	import ArticleList from '$lib/components/ArticleList.svelte';
	import Header from '$lib/components/Header.svelte';
	import { tablesDB } from '$lib';
	import { Query } from 'appwrite';
	import { DATABASE_ID, ARTICLES_TABLE_ID } from '$lib/appwrite';
	import { queryCache } from '$lib/cache';
	import { onMount } from 'svelte';

	let articles = $state<any[]>([]);
	let loading = $state(true);

	onMount(async () => {
		const queries = [Query.select(['*']), Query.orderDesc('$createdAt')];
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
</script>

<Header />
<ArticleList {articles} {loading} />
