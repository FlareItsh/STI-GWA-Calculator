<template>
	<div class="mx-auto my-2 flex max-w-4xl flex-col p-2">
		<AppNavbar>
			<UiHeading
				title="GWA Calculator"
				subtitle="Calculate your General Weighted Average with ease"
			/>
		</AppNavbar>

		<AppContainer class="mb-4">
			<!-- Single or Multiple Subjects Toggle -->
			<div class="flex items-center justify-center">
				<div
					class="bg-primary/50 flex w-fit flex-row items-center justify-center gap-2 rounded-lg p-1"
				>
					<button
						@click="activeTab = 'single'"
						:class="[
							'rounded-sm px-3 py-1 font-semibold',
							activeTab === 'single' ? 'bg-secondary text-white/90' : 'bg-primary text-black/90',
						]"
					>
						Single Subject
					</button>
					<button
						@click="activeTab = 'multiple'"
						:class="[
							'rounded-sm px-3 py-1 font-semibold',
							activeTab === 'multiple' ? 'bg-secondary text-white/90' : 'bg-primary text-black/90',
						]"
					>
						Multiple Subjects
					</button>
				</div>
			</div>

			<UiSingleSubjectCalculator v-if="activeTab === 'single'" />
			<UiMultipleSubjectsCalculator v-if="activeTab === 'multiple'" />
		</AppContainer>

		<!-- Grades Table Section -->
		<AppContainer>
			<div class="relative mb-4">
				<div class="text-center">
					<UiHeadingSmall
						title="Grades Table"
						subtitle="S.Y. 2025 - 2026"
					/>
				</div>
				<button
					@click="isTableVisible = !isTableVisible"
					class="border-primary text-primary hover:bg-primary focus:ring-primary focus:ring-opacity-50 absolute top-0 right-0 rounded-md border bg-transparent px-2 py-1 shadow-sm transition-all duration-200 hover:text-white hover:shadow-md focus:ring-1 focus:outline-none"
				>
					<Icon
						name="heroicons:chevron-down"
						:class="{ 'rotate-180': !isTableVisible }"
						class="h-5 w-5 transition-transform"
					/>
				</button>
			</div>
			<Transition name="table-transition">
				<UiGradesTable v-if="isTableVisible" />
			</Transition>
		</AppContainer>
		<AppFooter />
	</div>
</template>

<script setup>
	const isTableVisible = ref(true)
	const activeTab = ref('single')
</script>

<style scoped>
	.table-transition-enter-active,
	.table-transition-leave-active {
		transition: all 0.3s ease-in-out;
	}

	.table-transition-enter-from {
		opacity: 0;
		transform: translateY(-20px);
	}

	.table-transition-leave-to {
		opacity: 0;
		transform: translateY(-20px);
	}
</style>
