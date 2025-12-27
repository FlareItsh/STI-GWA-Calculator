<script setup lang="ts">
  defineProps({
    title: {
      type: String,
      default: '',
    },
    subtitle: {
      type: String,
      default: '',
    },
  })
</script>

<template>
  <div class="space-y-1 text-center">
    <h1 class="text-xl font-bold">{{ title }}</h1>
    <p class="text-foreground-muted text-sm">{{ subtitle }}</p>
  </div>
</template>
