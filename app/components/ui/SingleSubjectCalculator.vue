<script setup lang="ts">
	import { ref, watch } from 'vue'

	const termPercentages = {
		prelims: 0.2,
		midterms: 0.2,
		preFinals: 0.2,
		finals: 0.4,
	}

	const showResults = ref<boolean>(false)
	const showValidationModalSingle = ref(false)
	const validationMessagesSingle = ref<string[]>([])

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
		// Validate required inputs
		const missing: string[] = []
		if (prelims.value === null || prelims.value === '') missing.push('Prelims')
		if (midterms.value === null || midterms.value === '') missing.push('Midterms')
		if (preFinals.value === null || preFinals.value === '') missing.push('Pre-Finals')
		if (finals.value === null || finals.value === '') missing.push('Finals')
		if (missing.length > 0) {
			validationMessagesSingle.value = [
				`Please fill in all required fields before calculating: ${missing.join(', ')}.`,
			]
			showValidationModalSingle.value = true
			return
		}
		// Calculation logic
		const p = Number(prelims.value) || 0
		const m = Number(midterms.value) || 0
		const pf = Number(preFinals.value) || 0
		const f = Number(finals.value) || 0
		const weightedPrelims = p * termPercentages.prelims
		const weightedMidterms = m * termPercentages.midterms
		const weightedPreFinals = pf * termPercentages.preFinals
		const weightedFinals = f * termPercentages.finals
		averageGrade.value = weightedPrelims + weightedMidterms + weightedPreFinals + weightedFinals

		gwa.value = defineGWA(averageGrade.value || 0)
		remark.value = defineRemark(averageGrade.value || 0)

		showResults.value = true
	}

	function defineGWA(average: number): number {
		if (average >= 97.5) return 1.0
		if (average >= 94.5) return 1.25
		if (average >= 91.5) return 1.5
		if (average >= 86.5) return 1.75
		if (average >= 81.5) return 2.0
		if (average >= 76.0) return 2.25
		if (average >= 70.5) return 2.5
		if (average >= 65.0) return 2.75
		if (average >= 59.5) return 3.0
		return 5.0
	}

	function defineRemark(average: number): string {
		if (average >= 97.5 && average <= 100) return 'Excellent'
		if (average >= 94.5 && average <= 97.49) return 'Very Good'
		if (average >= 91.5 && average <= 94.49) return 'Very Good'
		if (average >= 86.5 && average <= 91.49) return 'Very Good'
		if (average >= 81.5 && average <= 86.49) return 'Satisfactory'
		if (average >= 76.0 && average <= 81.49) return 'Satisfactory'
		if (average >= 70.5 && average <= 75.99) return 'Satisfactory'
		if (average >= 65.0 && average <= 70.49) return 'Fair'
		if (average >= 59.5 && average <= 64.99) return 'Fair'
		return 'Failing'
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
					class="border-border bg-background text-foreground placeholder-foreground-subtle w-full rounded-sm border p-2 shadow-sm"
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
					class="border-border bg-background text-foreground placeholder-foreground-subtle w-full rounded-sm border p-2 shadow-sm"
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
					class="border-border bg-background text-foreground placeholder-foreground-subtle w-full rounded-sm border p-2 shadow-sm"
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
					class="border-border bg-background text-foreground placeholder-foreground-subtle w-full rounded-sm border p-2 shadow-sm"
				/>
			</div>
		</div>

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

	<!-- Beautiful Validation Modal (Single Subject) -->
	<div
		v-if="showValidationModalSingle"
		class="fixed inset-0 z-50 flex items-center justify-center p-4"
		aria-labelledby="modal-title"
		role="dialog"
		aria-modal="true"
	>
		<!-- Backdrop -->
		<div
			class="absolute inset-0 bg-black/50 backdrop-blur-sm"
			@click="showValidationModalSingle = false"
		></div>

		<!-- Modal Panel -->
		<div
			class="bg-modal border-modal-accent relative w-full max-w-md overflow-hidden rounded-2xl border-2 shadow-2xl transition-all"
		>
			<!-- Accent top border -->
			<div class="bg-warning h-1"></div>

			<div class="p-6">
				<div class="flex items-start gap-4">
					<div class="bg-warning/20 flex h-12 w-12 items-center justify-center rounded-full">
						<Icon
							name="heroicons:exclamation-triangle"
							class="text-warning h-7 w-7"
						/>
					</div>

					<div class="flex-1">
						<h3 class="text-modal-foreground mb-3 text-2xl font-bold">Missing Grades</h3>
						<p class="text-modal-foreground/80 text-base leading-relaxed">
							{{ validationMessagesSingle[0] }}
						</p>
					</div>
				</div>

				<div class="mt-8 flex justify-end gap-3">
					<button
						@click="showValidationModalSingle = false"
						class="bg-primary hover:bg-primary/90 rounded-xl px-6 py-3 font-semibold text-black/90 transition-all hover:scale-105 active:scale-100"
					>
						OK
					</button>
				</div>
			</div>
		</div>
	</div>

	<!-- Result Section -->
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
