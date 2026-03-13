<script setup>
import { computed } from 'vue'
import { session } from '@/composables/useAuth'
import AppLayout from '@/components/layout/AppLayout.vue'

const username = computed(() =>
  session.value?.user?.user_metadata?.username
  ?? session.value?.user?.email?.split('@')[0]
  ?? 'there'
)

const email = computed(() => session.value?.user?.email ?? '—')

const memberSince = computed(() => {
  const date = session.value?.user?.created_at
  if (!date) return '—'
  return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
})

const stats = [
  { label: 'Status', value: 'Active', accent: true },
  { label: 'Plan', value: 'Free tier' },
  { label: 'Member since', value: memberSince },
]
</script>

<template>
  <AppLayout>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-semibold text-stone-900">
        Good day, {{ username }} 👋
      </h1>
      <p class="mt-1 text-sm text-stone-500">Here's a quick overview of your account.</p>
    </div>

    <!-- Stats row -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-xl border border-stone-200 p-5"
      >
        <p class="text-xs font-medium text-stone-400 uppercase tracking-wide mb-1">{{ stat.label }}</p>
        <p
          class="text-lg font-semibold"
          :class="stat.accent ? 'text-emerald-600' : 'text-stone-900'"
        >
          {{ typeof stat.value === 'object' ? stat.value.value : stat.value }}
        </p>
      </div>
    </div>

    <!-- Account summary card -->
    <div class="bg-white rounded-xl border border-stone-200 p-6 mb-6">
      <h2 class="text-sm font-semibold text-stone-900 mb-4">Account details</h2>
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between py-2.5 border-b border-stone-100 last:border-0">
          <span class="text-sm text-stone-500">Username</span>
          <span class="text-sm font-medium text-stone-800">{{ username }}</span>
        </div>
        <div class="flex items-center justify-between py-2.5 border-b border-stone-100 last:border-0">
          <span class="text-sm text-stone-500">Email</span>
          <span class="text-sm font-medium text-stone-800">{{ email }}</span>
        </div>
        <div class="flex items-center justify-between py-2.5">
          <span class="text-sm text-stone-500">Member since</span>
          <span class="text-sm font-medium text-stone-800">{{ memberSince }}</span>
        </div>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="bg-white rounded-xl border border-stone-200 p-6">
      <h2 class="text-sm font-semibold text-stone-900 mb-4">Quick actions</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <RouterLink
          to="/account"
          class="flex items-center gap-3 p-4 rounded-lg border border-stone-200 hover:border-stone-400 hover:bg-stone-50 transition-all group"
        >
          <div class="w-8 h-8 rounded-md bg-stone-100 group-hover:bg-stone-200 flex items-center justify-center transition-colors">
            <svg class="w-4 h-4 text-stone-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-stone-800">Account settings</p>
            <p class="text-xs text-stone-400">Update profile &amp; password</p>
          </div>
        </RouterLink>

        <a
          href="https://supabase.com/docs"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-3 p-4 rounded-lg border border-stone-200 hover:border-stone-400 hover:bg-stone-50 transition-all group"
        >
          <div class="w-8 h-8 rounded-md bg-stone-100 group-hover:bg-stone-200 flex items-center justify-center transition-colors">
            <svg class="w-4 h-4 text-stone-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-stone-800">Supabase docs</p>
            <p class="text-xs text-stone-400">Explore the full platform</p>
          </div>
        </a>
      </div>
    </div>
  </AppLayout>
</template>
