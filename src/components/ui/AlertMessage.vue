<script setup>
defineProps({
  type: { type: String, default: 'error' }, // error | success | info
  message: { type: String, default: '' },
})
</script>

<template>
  <div
    v-if="message"
    class="px-4 py-3 rounded-lg text-sm"
    :class="{
      'bg-red-50 text-red-700 border border-red-200': type === 'error',
      'bg-green-50 text-green-700 border border-green-200': type === 'success',
      'bg-blue-50 text-blue-700 border border-blue-200': type === 'info',
    }"
  >
    {{ message }}
  </div>
</template>
