<script setup lang="ts">
	import { ref, watch } from 'vue'

	interface Row {
		id: number
		subject: string
		prelims: number | string | null
		midterms: number | string | null
		preFinals: number | string | null
		finals: number | string | null
		average: number | null
		gwa: number | null
	}

	const termPercentages = {
		prelims: 0.2,
		midterms: 0.2,
		preFinals: 0.2,
		finals: 0.4,
	}

	const rows = ref<Row[]>([
		{
			id: Date.now(),
			subject: '',
			prelims: null,
			midterms: null,
			preFinals: null,
			finals: null,
			average: null,
			gwa: null,
		},
	])

	// Watch rows deeply to clamp values and auto-update per-row averages
	watch(
		rows,
		(newRows) => {
			newRows.forEach((r, idx) => {
				;(['prelims', 'midterms', 'preFinals', 'finals'] as const).forEach((key) => {
					const value = r[key]
					const num = value === '' || value === null ? null : Number(value)
					if (num === null || isNaN(num)) {
						r[key] = null
					} else if (num < 0) {
						r[key] = 0
					} else if (num > 100) {
						r[key] = 100
					} else {
						r[key] = num
					}
				})
				updateRowAverage(idx)
			})
		},
		{ deep: true }
	)

	const showResults = ref(false)
	const averageGrade = ref<number | null>(null)
	const gwa = ref<number | null>(null)
	const remark = ref<string>('')

	function newRow(): Row {
		return {
			id: Date.now() + Math.random(),
			subject: '',
			prelims: null,
			midterms: null,
			preFinals: null,
			finals: null,
			average: null,
			gwa: null,
		}
	}

	function addRow() {
		rows.value.push(newRow())
	}

	function deleteRow(index: number) {
		rows.value.splice(index, 1)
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

	function updateRowAverage(index: number) {
		const r = rows.value[index]
		if (!r) return
		const p = Number(r.prelims) || 0
		const m = Number(r.midterms) || 0
		const pf = Number(r.preFinals) || 0
		const f = Number(r.finals) || 0
		const weighted =
			p * termPercentages.prelims +
			m * termPercentages.midterms +
			pf * termPercentages.preFinals +
			f * termPercentages.finals
		r.average = Number(weighted.toFixed(2))
		r.gwa = defineGWA(r.average)
	}

	function calculateAll() {
		// ensure per-row values are up-to-date
		let sum = 0
		rows.value.forEach((r, idx) => {
			updateRowAverage(idx)
			sum += r.average || 0
		})

		const count = rows.value.length || 1
		averageGrade.value = Number((sum / count).toFixed(2))
		gwa.value = defineGWA(averageGrade.value || 0)
		remark.value = defineRemark(averageGrade.value || 0)
		showResults.value = true
	}

	function clearAll() {
		rows.value = [newRow()]
		averageGrade.value = null
		gwa.value = null
		remark.value = ''
		showResults.value = false
	}
</script>

<template>
	<form class="mt-6 text-sm">
		<table class="w-full border-collapse">
			<thead>
				<tr>
					<th class="border-b border-gray-300 p-2 text-left">Subject</th>
					<th class="border-b border-gray-300 p-2 text-left">Prelims</th>
					<th class="border-b border-gray-300 p-2 text-left">Midterms</th>
					<th class="border-b border-gray-300 p-2 text-left">Pre-Finals</th>
					<th class="border-b border-gray-300 p-2 text-left">Finals</th>
					<th class="border-b border-gray-300 p-2 text-left">Avg</th>
					<th class="border-b border-gray-300 p-2 text-left">GWA</th>
					<th class="border-b border-gray-300 p-2 text-left">Actions</th>
				</tr>
			</thead>
			<tbody>
				<tr
					v-for="(row, idx) in rows"
					:key="row.id"
				>
					<td class="p-2">
						<input
							v-model="row.subject"
							type="text"
							placeholder="Subject (optional)"
							class="border-border w-full rounded-sm border p-2 shadow-sm"
						/>
					</td>
					<td class="p-2">
						<input
							@input="updateRowAverage(idx)"
							v-model="row.prelims"
							type="number"
							min="0"
							max="100"
							placeholder="0-100"
							class="border-border w-full rounded-sm border p-2 shadow-sm"
						/>
					</td>
					<td class="p-2">
						<input
							@input="updateRowAverage(idx)"
							v-model="row.midterms"
							type="number"
							min="0"
							max="100"
							placeholder="0-100"
							class="border-border w-full rounded-sm border p-2 shadow-sm"
						/>
					</td>
					<td class="p-2">
						<input
							@input="updateRowAverage(idx)"
							v-model="row.preFinals"
							type="number"
							min="0"
							max="100"
							placeholder="0-100"
							class="border-border w-full rounded-sm border p-2 shadow-sm"
						/>
					</td>
					<td class="p-2">
						<input
							@input="updateRowAverage(idx)"
							v-model="row.finals"
							type="number"
							min="0"
							max="100"
							placeholder="0-100"
							class="border-border w-full rounded-sm border p-2 shadow-sm"
						/>
					</td>
					<td class="p-2 text-center">
						{{ row.average !== null ? row.average.toFixed(2) : 'N/A' }}
					</td>
					<td class="p-2 text-center">{{ row.gwa !== null ? row.gwa.toFixed(2) : 'N/A' }}</td>
					<td class="p-2 text-center">
						<button
							@click.prevent="deleteRow(idx)"
							class="inline-flex items-center justify-center rounded-sm bg-red-100 p-2"
						>
							<Icon
								name="heroicons:trash"
								class="h-4 w-4 text-red-600 hover:text-red-800"
							/>
						</button>
					</td>
				</tr>
			</tbody>
		</table>
	</form>

	<div class="mt-6 flex items-center justify-end">
		<button
			@click.prevent="addRow"
			class="bg-secondary inline-flex items-center rounded-sm px-3 py-1 font-semibold text-white"
		>
			<Icon
				name="heroicons:plus"
				class="mr-1 inline-block"
				:width="18"
				stroke-width="2"
			/>
			Add Subject
		</button>
	</div>

	<div class="mt-6 flex items-center justify-center gap-2">
		<button
			@click.prevent="calculateAll"
			class="bg-primary rounded-sm px-3 py-1 font-semibold text-black/90"
		>
			Calculate
		</button>
		<button
			@click.prevent="clearAll"
			class="bg-tertiary/70 rounded-sm px-3 py-1 font-semibold text-white"
		>
			Clear All
		</button>
	</div>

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
