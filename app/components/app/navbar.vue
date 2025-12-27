<script setup lang="ts">
	const isDark = ref(false)

	onMounted(() => {
		// Check system preference or localStorage
		const savedTheme = localStorage.getItem('theme')
		const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

		if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
			isDark.value = true
			document.documentElement.classList.add('dark')
		}
	})

	const toggleTheme = () => {
		isDark.value = !isDark.value

		if (isDark.value) {
			document.documentElement.classList.add('dark')
			localStorage.setItem('theme', 'dark')
		} else {
			document.documentElement.classList.remove('dark')
			localStorage.setItem('theme', 'light')
		}
	}
</script>

<template>
	<div class="mb-8 flex items-center justify-center gap-4 p-4">
		<Icon
			name="lucide:graduation-cap"
			class="text-primary text-7xl"
		/>
		<slot />
		<!-- Theme Toggle -->
		<button
			@click="toggleTheme"
			class="hover:bg-border/20 border-border text-primary flex animate-bounce items-center rounded-sm border bg-transparent p-2 transition-colors"
			:aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
		>
			<Icon
				:name="isDark ? 'lucide:moon' : 'lucide:sun'"
				class="text-lg"
			/>
		</button>
	</div>
</template>
