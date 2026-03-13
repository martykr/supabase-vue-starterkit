<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink, useLink } from 'vue-router'
import { session, signOut } from '@/composables/useAuth'

const router = useRouter()
const signingOut = ref(false)

async function handleSignOut() {
  signingOut.value = true
  try {
    await signOut()
    router.push({ name: 'Login' })
  } finally {
    signingOut.value = false
  }
}

const username = () => session.value?.user?.user_metadata?.username ?? session.value?.user?.email?.split('@')[0] ?? 'User'
</script>

<template>
  <div class="min-h-screen bg-stone-50 font-sans">
    <!-- Top Navigation -->
    <header class="bg-white border-b border-stone-200 sticky top-0 z-10">
      <div class="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <!-- Brand -->
        <div class="flex items-center gap-6">
          <RouterLink to="/dashboard" class="flex items-center gap-2 text-stone-900">
            <div class="w-7 h-7 rounded-md bg-stone-900 flex items-center justify-center">
              <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <span class="font-semibold text-sm tracking-tight">StarterKit</span>
          </RouterLink>

          <!-- Nav links -->
          <nav class="flex items-center gap-1">
            <RouterLink
              to="/dashboard"
              class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              :class="$route.name === 'Dashboard' ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50'"
            >
              Dashboard
            </RouterLink>
          </nav>
        </div>

        <!-- Right side -->
        <div class="flex items-center gap-3">
          <RouterLink
            to="/account"
            class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors"
            :class="$route.name === 'Account' ? 'bg-stone-100 text-stone-900 font-medium' : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50'"
          >
            <div class="w-5 h-5 rounded-full bg-stone-900 flex items-center justify-center text-white text-xs font-semibold">
              {{ username().charAt(0).toUpperCase() }}
            </div>
            <span class="hidden sm:inline">{{ username() }}</span>
          </RouterLink>

          <button
            @click="handleSignOut"
            :disabled="signingOut"
            class="px-3 py-1.5 text-sm text-stone-500 hover:text-stone-700 hover:bg-stone-50 rounded-lg transition-colors disabled:opacity-50"
          >
            {{ signingOut ? 'Signing out…' : 'Sign out' }}
          </button>
        </div>
      </div>
    </header>

    <!-- Page Content -->
    <main class="max-w-5xl mx-auto px-6 py-10">
      <slot />
    </main>
  </div>
</template>
