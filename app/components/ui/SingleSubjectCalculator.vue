<script setup lang="ts">
	import { ref, watch } from 'vue'

	const termPercentages = {
		prelims: 0.2,
		midterms: 0.2,
		preFinals: 0.2,
		finals: 0.4,
	}

	const showResults = ref<boolean>(false)

	const prelims = ref<number | string | null>(null)
	const midterms = ref<number | string | null>(null)
	const preFinals = ref<number | string | null>(null)
	const finals = ref<number | string | null>(null)

	const averageGrade = ref<number | null>(null)
	const gwa = ref<number | null>(null)
	const remark = ref<string>('')

	// Watchers to clamp values between 0 and 100
	watch(prelims, (newVal) => {
		const val = newVal === '' || newVal === null ? null : Number(newVal)
		if (val === null || isNaN(val)) {
			prelims.value = null
			return
		}
		if (val < 0) prelims.value = 0
		else if (val > 100) prelims.value = 100
		else prelims.value = val
	})

	watch(midterms, (newVal) => {
		const val = newVal === '' || newVal === null ? null : Number(newVal)
		if (val === null || isNaN(val)) {
			midterms.value = null
			return
		}
		if (val < 0) midterms.value = 0
		else if (val > 100) midterms.value = 100
		else midterms.value = val
	})

	watch(preFinals, (newVal) => {
		const val = newVal === '' || newVal === null ? null : Number(newVal)
		if (val === null || isNaN(val)) {
			preFinals.value = null
			return
		}
		if (val < 0) preFinals.value = 0
		else if (val > 100) preFinals.value = 100
		else preFinals.value = val
	})

	watch(finals, (newVal) => {
		const val = newVal === '' || newVal === null ? null : Number(newVal)
		if (val === null || isNaN(val)) {
			finals.value = null
			return
		}
		if (val < 0) finals.value = 0
		else if (val > 100) finals.value = 100
		else finals.value = val
	})

	function calculateAverage() {
		// Calculation logic will go here
		const p = Number(prelims.value) || 0
		const m = Number(midterms.value) || 0
		const pf = Number(preFinals.value) || 0
		const f = Number(finals.value) || 0
		const weightedPrelims = p * termPercentages.prelims
		const weightedMidterms = m * termPercentages.midterms
		const weightedPreFinals = pf * termPercentages.preFinals
		const weightedFinals = f * termPercentages.finals
		averageGrade.value = weightedPrelims + weightedMidterms + weightedPreFinals + weightedFinals

		// Add logic for GWA and remark based on averageGrade
		gwa.value = defineGWA(averageGrade.value || 0)
		remark.value = defineRemark(averageGrade.value || 0)

		// show the results section
		showResults.value = true
	}

	function defineGWA(average: number): number {
		// Placeholder logic for GWA calculation
		if (average >= 97.5) return 1.0
		if (average >= 94.5) return 1.25
		if (average >= 91.5) return 1.5
		if (average >= 86.5) return 1.75
		if (average >= 81.5) return 2.0
		if (average >= 76.0) return 2.25
		if (average >= 70.5) return 2.5
		if (average >= 65.0) return 2.75
		if (average >= 59.5) return 3.0
		return 5.0 // Failing grade
	}

	function defineRemark(average: number): string {
		// Placeholder logic for remark based on average
		if (average >= 97.5 && average <= 100) return 'Excellent'
		if (average >= 94.5 && average <= 97.49) return 'Very Good'
		if (average >= 91.5 && average <= 94.49) return 'Very Good'
		if (average >= 86.5 && average <= 91.49) return 'Very Good'
		if (average >= 81.5 && average <= 86.49) return 'Satisfactory'
		if (average >= 76.0 && average <= 81.49) return 'Satisfactory'
		if (average >= 70.5 && average <= 75.99) return 'Satisfactory'
		if (average >= 65.0 && average <= 70.49) return 'Fair'
		if (average >= 59.5 && average <= 64.99) return 'Fair'
		return 'Failing' // Failing grade
	}

	function clearAll() {
		prelims.value = null
		midterms.value = null
		preFinals.value = null
		finals.value = null
		averageGrade.value = null
		gwa.value = null
		remark.value = ''
		showResults.value = false
	}
</script>

<template>
	<form class="mt-6 text-sm">
		<div class="grid grid-cols-1 gap-4 md:grid-cols-4">
			<div class="flex flex-col">
				<label
					for="prelims"
					class="mb-2"
					>Prelims:</label
				>
				<input
					v-model="prelims"
					type="number"
					min="0"
					max="100"
					id="prelims"
					placeholder="0-100"
					class="border-border focus:border-primary focus:ring-primary focus:ring-opacity-50 rounded-md border p-2 shadow-sm"
				/>
			</div>
			<div class="flex flex-col">
				<label
					for="midterms"
					class="mb-2"
					>Midterms:</label
				>
				<input
					v-model="midterms"
					type="number"
					min="0"
					max="100"
					id="midterms"
					placeholder="0-100"
					class="border-border focus:border-primary focus:ring-primary focus:ring-opacity-50 rounded-md border p-2 shadow-sm"
				/>
			</div>
			<div class="flex flex-col">
				<label
					for="pre-finals"
					class="mb-2"
					>Pre-Finals:</label
				>
				<input
					v-model="preFinals"
					type="number"
					min="0"
					max="100"
					id="pre-finals"
					placeholder="0-100"
					class="border-border focus:border-primary focus:ring-primary focus:ring-opacity-50 rounded-md border p-2 shadow-sm"
				/>
			</div>
			<div class="flex flex-col">
				<label
					for="finals"
					class="mb-2"
					>Finals:</label
				>
				<input
					v-model="finals"
					type="number"
					min="0"
					max="100"
					id="finals"
					placeholder="0-100"
					class="border-border focus:border-primary focus:ring-primary focus:ring-opacity-50 rounded-md border p-2 shadow-sm"
				/>
			</div>
		</div>

		<!--Calculate and Clear Buttons-->
		<div class="mt-6 flex items-center justify-center gap-2">
			<button
				@click="calculateAverage"
				type="button"
				class="bg-primary rounded-sm px-3 py-1 font-semibold text-black/90"
			>
				Calculate
			</button>
			<button
				@click="clearAll"
				type="button"
				class="bg-tertiary/70 rounded-sm px-3 py-1 font-semibold text-white"
			>
				Clear All
			</button>
		</div>
	</form>

	<!-- GWA Result Section -->
	<AppContainer
		v-if="showResults"
		class="my-4"
	>
		<div class="text-center">
			<UiHeadingSmall title="Grade Result" />
			<div class="flex justify-between">
				<div class="mt-4 flex flex-col">
					<h3 class="text-sm font-bold">Average Grade</h3>
					<h2 class="text-primary text-3xl font-bold">{{ averageGrade?.toFixed(2) || 'N/A' }}</h2>
				</div>
				<div class="mt-4 flex flex-col">
					<h3 class="text-sm font-bold">GWA</h3>
					<h2 class="text-primary text-3xl font-bold">{{ gwa?.toFixed(2) || 'N/A' }}</h2>
				</div>
				<div class="mt-4 flex flex-col">
					<h3 class="text-sm font-bold">Remark</h3>
					<h2 class="text-primary text-3xl font-bold">{{ remark || 'N/A' }}</h2>
				</div>
			</div>
		</div>
	</AppContainer>
</template>
