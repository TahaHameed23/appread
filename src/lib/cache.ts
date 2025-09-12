// In-memory cache for query results
class QueryCache {
	private cache = new Map<string, { data: unknown; timestamp: number; ttl: number }>();

	set(key: string, data: unknown, ttlMinutes = 5) {
		this.cache.set(key, {
			data,
			timestamp: Date.now(),
			ttl: ttlMinutes * 60 * 1000 // Convert to milliseconds
		});
	}

	get(key: string) {
		const item = this.cache.get(key);
		if (!item) return null;

		// Check if expired
		if (Date.now() - item.timestamp > item.ttl) {
			this.cache.delete(key);
			return null;
		}

		return item.data;
	}

	clear() {
		this.cache.clear();
	}

	delete(key: string) {
		this.cache.delete(key);
	}

	// Generate cache key from query parameters
	generateKey(databaseId: string, tableId: string, queries: unknown[] = []) {
		return `${databaseId}-${tableId}-${JSON.stringify(queries)}`;
	}
}

export const queryCache = new QueryCache();
