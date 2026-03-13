<script setup>
import { useRouter } from 'vue-router'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import AppButton from '@/components/ui/AppButton.vue'

const router = useRouter()
</script>

<template>
  <AuthLayout title="Check your email" subtitle="Confirm your address to activate your account.">
    <div class="flex flex-col gap-5 text-center">
      <!-- Icon -->
      <div class="mx-auto w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center">
        <svg class="w-6 h-6 text-stone-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      </div>
      <p class="text-sm text-stone-600 leading-relaxed">
        We've sent a confirmation email. Click the link inside to verify your account and get started.
      </p>
      <AppButton variant="secondary" :full="true" @click="router.push({ name: 'Login' })">
        Back to sign in
      </AppButton>
    </div>
  </AuthLayout>
</template>
