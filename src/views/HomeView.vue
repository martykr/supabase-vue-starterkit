<script setup>
import { isAuthenticated } from '@/composables/useAuth'
</script>

<template>
  <div class="min-h-screen bg-surface-1 flex flex-col">

    <!-- Subtle grid background -->
    <div class="fixed inset-0 pointer-events-none"
         style="background-image: linear-gradient(#e4e4e0 1px, transparent 1px), linear-gradient(90deg, #e4e4e0 1px, transparent 1px);
                background-size: 32px 32px;
                mask-image: radial-gradient(ellipse 100% 60% at 50% 0%, black 40%, transparent 100%);
                opacity: 0.45;" />

    <!-- Nav -->
    <nav class="px-6 h-14 flex items-center justify-between border-b border-border bg-surface-1/80 backdrop-blur-md sticky top-0 z-10">
      <div class="flex items-center gap-2">
        <span class="w-6 h-6 bg-gray-900 rounded-md flex items-center justify-center text-white font-mono text-[11px] font-semibold">↗</span>
        <span class="text-sm font-semibold tracking-tight text-gray-900">StarterKit</span>
      </div>
      <div class="flex items-center gap-2">
        <template v-if="isAuthenticated">
          <RouterLink to="/dashboard" class="text-sm text-muted hover:text-gray-900 transition-colors px-3 py-1.5">
            Dashboard
          </RouterLink>
        </template>
        <template v-else>
          <RouterLink to="/login" class="text-sm text-muted hover:text-gray-900 transition-colors px-3 py-1.5">
            Sign in
          </RouterLink>
          <RouterLink
            to="/register"
            class="bg-gray-900 text-white text-sm font-medium px-4 py-1.5 rounded hover:bg-gray-800 transition-colors tracking-[-0.01em]"
          >
            Get started
          </RouterLink>
        </template>
      </div>
    </nav>

    <!-- Hero -->
    <main class="relative flex-1 flex flex-col items-center justify-center px-6 text-center py-12">

      <!-- Badge -->
      <div class="inline-flex items-center gap-2 bg-surface-0 border border-border rounded-full px-4 py-1.5 text-xs text-muted font-mono mb-10 shadow-card">
        <span class="w-1.5 h-1.5 bg-green-500 rounded-full" />
        Vue 3 · Vite · Supabase
      </div>

      <!-- Heading -->
      <h1 class="text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.1] mb-5 text-gray-900 max-w-xl">
        Supabase starterkit.<br/>
        <span class="text-muted">Ship faster.</span>
      </h1>

      <p class="text-muted text-base leading-relaxed mb-10 max-w-sm">
        A lightweight Vue + Vite starter kit for Supabase with full authentication flow and account management — built clean, so you can build on top.
      </p>

      <!-- CTAs -->
      <div class="flex items-center justify-center gap-3 mb-20">
        <RouterLink
          to="/register"
          class="bg-gray-900 text-white text-sm font-medium px-6 py-2.5 rounded-md hover:bg-gray-800 active:scale-[0.99] transition-all duration-150 tracking-[-0.01em]"
        >
          Get started free
        </RouterLink>
        <RouterLink
          to="/login"
          class="bg-surface-0 border border-border text-sm text-gray-700 font-medium px-6 py-2.5 rounded-md hover:bg-surface-2 transition-colors"
        >
          Sign in
        </RouterLink>
      </div>

      <!-- Feature cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl w-full text-left">
        <div class="bg-surface-0 border border-border rounded-xl p-5 shadow-card">
          <div class="w-8 h-8 bg-surface-2 rounded-lg flex items-center justify-center mb-3 text-sm">🔐</div>
          <p class="text-sm font-medium text-gray-900 mb-1">Full auth flow</p>
          <p class="text-xs text-muted leading-relaxed">Register, login, reset and update password — all wired up.</p>
        </div>
        <div class="bg-surface-0 border border-border rounded-xl p-5 shadow-card">
          <div class="w-8 h-8 bg-surface-2 rounded-lg flex items-center justify-center mb-3 text-sm">🛡️</div>
          <p class="text-sm font-medium text-gray-900 mb-1">Protected routes</p>
          <p class="text-xs text-muted leading-relaxed">Navigation guards keep unauthenticated users out of the app.</p>
        </div>
        <div class="bg-surface-0 border border-border rounded-xl p-5 shadow-card">
          <div class="w-8 h-8 bg-surface-2 rounded-lg flex items-center justify-center mb-3 text-sm">⚡</div>
          <p class="text-sm font-medium text-gray-900 mb-1">Minimal & fast</p>
          <p class="text-xs text-muted leading-relaxed">No bloat. Just Vite, Vue 3, Tailwind and Supabase.</p>
        </div>
      </div>

    </main>

    <!-- Footer -->
    <footer class="relative px-6 h-12 flex items-center justify-center border-t border-border">
      <p class="text-xs text-muted font-mono">Built with Supabase + Vue 3 + Vite</p>
    </footer>

  </div>
</template>
