<script setup>
defineProps({
  label: { type: String, required: true },
  error: { type: String, default: '' },
  id: { type: String, required: true },
})
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="text-sm font-medium text-stone-700">{{ label }}</label>
    <slot />
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>
