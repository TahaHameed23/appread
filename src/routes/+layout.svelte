<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import binaryIcon from '$lib/assets/binary.svg';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="shortcut icon" href={favicon} type="image/x-icon" />
	<meta name="apple-mobile-web-app-title" content="Appread" />
	<title>Appread</title>
</svelte:head>

{@render children?.()}

<div class="fixed right-4 bottom-4 z-50">
	<a
		href="https://github.com/TahaHameed23"
		target="_blank"
		rel="noopener noreferrer"
		class="group flex items-center gap-1 rounded-full bg-gray-900 px-3 py-2 text-xs text-white/70 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-gray-900/80 hover:text-white/90"
	>
		<span class="text-xs font-medium">built with</span>
		<!-- Binary SVG from assets -->
		<img
			src={binaryIcon}
			alt="Binary"
			class="h-6 w-6 brightness-0 invert transition-transform duration-200 group-hover:scale-105"
		/>
		<span class="text-xs">by</span>
		<span class="text-xs font-semibold text-blue-300">@TahaHameed23</span>
	</a>
</div>
