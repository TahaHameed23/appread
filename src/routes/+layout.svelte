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

<div class="end-1 right-0 z-50 flex justify-end lg:fixed lg:bottom-0">
	<a
		href="https://github.com/TahaHameed23"
		target="_blank"
		rel="noopener noreferrer"
		class="group flex gap-1 rounded-tl-lg bg-gray-900 px-3 pt-3 pb-1 text-xs text-white/70 backdrop-blur-sm transition-all duration-200 hover:bg-gray-900/80 hover:text-white/90"
	>
		<span class="text-xs font-medium">built with</span>
		<!-- Binary SVG from assets -->
		<img
			src={binaryIcon}
			alt="Binary"
			class="-mt-1 h-6 w-6 brightness-0 invert transition-transform duration-200"
		/>
		<span class="text-xs">by</span>
		<span class="text-xs font-semibold text-blue-300">@TahaHameed23</span>
	</a>
</div>
