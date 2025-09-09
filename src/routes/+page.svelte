<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import ArticleList from '$lib/components/ArticleList.svelte';
	export let articles = [
		{
			id: 1,
			title: 'Introduction to Svelte and SvelteKit',
			description:
				'Learn the fundamentals of Svelte and SvelteKit for building modern web applications with reactive components and server-side rendering.',
			source: 'Tech Blog',
			url: 'https://techblog.com/svelte-sveltekit-intro',
			createdAt: '2024-01-15'
		},
		{
			id: 2,
			title: 'Building Modern Web Applications with TypeScript',
			description:
				'Explore how TypeScript enhances web development with static typing, better tooling, and improved code maintainability.',
			source: 'Dev Community',
			url: 'https://devcommunity.com/typescript-web-apps',
			createdAt: '2024-01-12'
		},
		{
			id: 3,
			title: 'State Management in Frontend Frameworks',
			description:
				'Compare different state management solutions and learn when to use each approach in modern frontend applications.',
			source: 'JavaScript Weekly',
			url: 'https://jsweekly.com/state-management-guide',
			createdAt: '2024-01-10'
		},
		{
			id: 4,
			title: 'Performance Optimization Techniques for Web Apps',
			description:
				'Discover proven strategies to improve web application performance, from code splitting to image optimization.',
			source: 'Performance Hub',
			url: 'https://performancehub.com/optimization-techniques',
			createdAt: '2024-01-08'
		},
		{
			id: 5,
			title: 'CSS Grid vs Flexbox: When to Use Which',
			description:
				'Understand the differences between CSS Grid and Flexbox and learn which layout method to choose for your projects.',
			source: 'CSS Tricks',
			url: 'https://css-tricks.com/grid-vs-flexbox',
			createdAt: '2024-01-05'
		}
	];
</script>

<Header />
<ArticleList {articles} />
