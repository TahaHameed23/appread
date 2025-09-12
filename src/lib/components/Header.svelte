<script lang="ts">
	import { NavigationMenu } from 'bits-ui';
	import { page } from '$app/state';
	import { blur, fade } from 'svelte/transition';
	let path = page.url.pathname;
</script>

<header class="bg-background relative mb-1 flex items-center px-6 py-8">
	<!-- Appread centered -->
	<div class="flex w-full flex-col items-center justify-center">
		<span class="text-accent text-3xl font-bold tracking-tighter select-none">Appread</span>
		<p transition:fade>
			{page.url.pathname === '/'
				? ''
				: page.url.pathname.split('/')[1].replace(/^./, (char) => char.toUpperCase())}
		</p>
	</div>

	<!-- Feed tab on far right (absolutely positioned) -->
	<div class="absolute right-6" transition:fade>
		<NavigationMenu.Root class="relative ">
			<NavigationMenu.List class="flex items-center">
				<NavigationMenu.Item>
					<NavigationMenu.Trigger
						class=" hover:text-accent group  flex cursor-pointer items-center gap-1 bg-black font-medium transition-colors lg:px-4"
					>
						Feeds
						<svg
							class="h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-180"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M19 9l-7 7-7-7"
							></path>
						</svg>
					</NavigationMenu.Trigger>
					<NavigationMenu.Content
						class="animate-in fade-in-0 slide-in-from-top-1 absolute top-full right-0 mt-3 mb-2 min-w-[150px] rounded-lg border bg-black px-2 py-3 shadow-lg duration-200"
					>
						{#if path !== '/'}
							<NavigationMenu.Link
								href="/"
								class="hover:text-accent block rounded px-3 py-2 text-sm transition-colors hover:bg-gray-800"
							>
								Home
							</NavigationMenu.Link>
						{/if}
						{#if path !== '/engineering'}
							<NavigationMenu.Link
								href="/engineering"
								class="hover:text-accent block rounded px-3 py-2 text-sm transition-colors hover:bg-gray-800"
							>
								Engineering
							</NavigationMenu.Link>
						{/if}
						{#if path !== '/community'}
							<NavigationMenu.Link
								href="/community"
								class="hover:text-accent block rounded px-3 py-2 text-sm transition-colors hover:bg-gray-800"
							>
								Community
							</NavigationMenu.Link>
						{/if}
					</NavigationMenu.Content>
				</NavigationMenu.Item>
			</NavigationMenu.List>
		</NavigationMenu.Root>
	</div>
</header>
