<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-4 py-12">
    <!-- Logo mark -->
    <div class="mb-8 flex items-center gap-2.5">
      <div class="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center">
        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      </div>
      <span class="font-semibold text-stone-900 tracking-tight">StarterKit</span>
    </div>

    <!-- Card -->
    <div class="w-full max-w-sm bg-white rounded-2xl border border-stone-200 shadow-sm p-8">
      <div class="mb-6">
        <h1 class="text-xl font-semibold text-stone-900">{{ title }}</h1>
        <p v-if="subtitle" class="mt-1 text-sm text-stone-500">{{ subtitle }}</p>
      </div>
      <slot />
    </div>

    <!-- Footer links slot -->
    <div class="mt-5 text-sm text-stone-500">
      <slot name="footer" />
    </div>
  </div>
</template>
