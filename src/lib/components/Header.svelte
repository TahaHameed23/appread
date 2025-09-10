<script lang="ts">
	import { NavigationMenu } from 'bits-ui';
</script>

<header class="bg-background relative mb-6 flex items-center px-6 py-8">
	<!-- Appread centered -->
	<div class="flex w-full justify-center">
		<span class="text-accent text-3xl font-bold tracking-tighter select-none">Appread</span>
	</div>

	<!-- Feed tab on far right (absolutely positioned) -->
	<div class="absolute right-6">
		<NavigationMenu.Root class="relative">
			<NavigationMenu.List class="flex items-center">
				<NavigationMenu.Item>
					<NavigationMenu.Trigger
						class="text-text hover:text-accent group flex cursor-pointer items-center gap-1 bg-black px-4 py-2 font-medium transition-colors"
					>
						Feed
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
						class="animate-in fade-in-0 slide-in-from-top-1 absolute top-full right-0 mt-2 min-w-[160px] rounded-lg border bg-black p-2 shadow-lg duration-200"
					>
						<NavigationMenu.Link
							href="/eng-feed"
							class="hover:text-accent block rounded px-3 py-2 text-sm transition-colors hover:bg-gray-800"
						>
							Engineering Feed
						</NavigationMenu.Link>
						<NavigationMenu.Link
							href="/community-feed"
							class="hover:text-accent block rounded px-3 py-2 text-sm transition-colors hover:bg-gray-800"
						>
							Community Feed
						</NavigationMenu.Link>
					</NavigationMenu.Content>
				</NavigationMenu.Item>
			</NavigationMenu.List>
		</NavigationMenu.Root>
	</div>
</header>
