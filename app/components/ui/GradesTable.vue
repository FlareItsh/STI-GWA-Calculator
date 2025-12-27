<script setup lang="ts">
  const grades = [
    {
      range: '97.50 - 100.00',
      gwa: '1.00',
      remark: 'Excellent',
      bgColor: 'emerald-200',
      textColor: 'emerald-800',
    },
    {
      range: '94.50 - 97.49',
      gwa: '1.25',
      remark: 'Very Good',
      bgColor: 'emerald-100',
      textColor: 'emerald-800',
    },
    {
      range: '91.50 - 94.49',
      gwa: '1.50',
      remark: 'Very Good',
      bgColor: 'emerald-100',
      textColor: 'emerald-800',
    },
    {
      range: '86.50 - 91.49',
      gwa: '1.75',
      remark: 'Very Good',
      bgColor: 'emerald-100',
      textColor: 'emerald-800',
    },
    {
      range: '81.50 - 86.49',
      gwa: '2.00',
      remark: 'Satisfactory',
      bgColor: 'sky-100',
      textColor: 'sky-800',
    },
    {
      range: '76.00 - 81.49',
      gwa: '2.25',
      remark: 'Satisfactory',
      bgColor: 'sky-100',
      textColor: 'sky-800',
    },
    {
      range: '70.50 - 75.99',
      gwa: '2.50',
      remark: 'Satisfactory',
      bgColor: 'sky-100',
      textColor: 'sky-800',
    },
    {
      range: '65.00 - 70.49',
      gwa: '2.75',
      remark: 'Fair',
      bgColor: 'amber-100',
      textColor: 'amber-800',
    },
    {
      range: '59.50 - 64.99',
      gwa: '3.00',
      remark: 'Fair',
      bgColor: 'amber-100',
      textColor: 'amber-800',
    },
    {
      range: '0.00 - 59.49',
      gwa: '5.00',
      remark: 'Failed',
      bgColor: 'rose-100',
      textColor: 'rose-800',
    },
  ]
</script>

<template>
  <div class="border-secondary overflow-hidden rounded-lg border">
    <table class="min-w-full">
      <thead class="bg-secondary">
        <tr class="text-white">
          <th class="border-secondary border px-4 py-2 text-left">Grade Range</th>
          <th class="border-secondary border px-4 py-2 text-left">GWA</th>
          <th class="border-secondary border px-4 py-2 text-center">Remarks</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="grade in grades"
          :key="grade.range"
        >
          <td class="border-secondary border px-4 py-2">{{ grade.range }}</td>
          <td class="border-secondary border px-4 py-2">{{ grade.gwa }}</td>
          <td class="border-secondary border px-4 py-2 text-center align-middle">
            <span
              :class="`inline-block rounded-full bg-${grade.bgColor} px-3 py-1 text-sm font-medium text-${grade.textColor}`"
              >{{ grade.remark }}</span
            >
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
