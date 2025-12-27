<script setup lang="ts">
	// Footer has no special logic for now
</script>

<template>
	<AppContainer class="bg-secondary/20 mt-8">
		<footer class="flex flex-col items-center justify-between gap-4 py-6 text-sm md:flex-row">
			<div class="flex items-center gap-3">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="text-primary h-8 w-8"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M12 2v20M2 12h20"
					/>
				</svg>
				<div>
					<div class="text-xl font-semibold">GWA Calculator</div>
					<div class="text-foreground-muted text-sm">Built by Rayver Dasalla (Flare Itoshi)</div>
				</div>
			</div>

			<div class="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
				<a
					href="https://github.com/FlareItsh"
					target="_blank"
					rel="noopener noreferrer"
					class="flex w-full items-center justify-center gap-2 rounded-sm px-3 py-2 hover:bg-gray-100 sm:w-auto sm:px-3 sm:py-1"
				>
					<Icon
						name="lucide:github"
						class="h-5 w-5"
					/>
					<span>GitHub</span>
				</a>

				<a
					href="https://rayver-dasalla.vercel.app/"
					target="_blank"
					rel="noopener noreferrer"
					class="flex w-full items-center justify-center gap-2 rounded-sm px-3 py-2 hover:bg-gray-100 sm:w-auto sm:px-3 sm:py-1"
				>
					<Icon
						name="lucide:external-link"
						class="h-5 w-5"
					/>
					<span>Portfolio</span>
				</a>
			</div>
		</footer>
	</AppContainer>
</template>
