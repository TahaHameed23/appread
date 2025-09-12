import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	// Return empty initially for instant route change
	return {
		feed: {
			total: 0,
			rows: []
		}
	};
};
