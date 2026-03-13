<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signIn } from '@/composables/useAuth'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import FormField from '@/components/ui/FormField.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'

const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  error.value = ''
  loading.value = true
  try {
    await signIn({ email: email.value, password: password.value })
    const redirect = router.currentRoute.value.query.redirect || '/dashboard'
    router.push(redirect)
  } catch (err) {
    error.value = err.message ?? 'Could not sign in. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Welcome back" subtitle="Sign in to your account to continue.">
    <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
      <AlertMessage type="error" :message="error" />

      <FormField label="Email" id="email">
        <AppInput id="email" v-model="email" type="email" placeholder="you@example.com" :disabled="loading" />
      </FormField>

      <FormField label="Password" id="password">
        <AppInput id="password" v-model="password" type="password" placeholder="••••••••" :disabled="loading" />
      </FormField>

      <div class="flex justify-end -mt-1">
        <RouterLink to="/forgot-password" class="text-xs text-stone-500 hover:text-stone-800 transition-colors">
          Forgot password?
        </RouterLink>
      </div>

      <AppButton type="submit" :loading="loading" :full="true">
        Sign in
      </AppButton>
    </form>

    <template #footer>
      Don't have an account?
      <RouterLink to="/register" class="font-medium text-stone-800 hover:underline ml-1">Sign up</RouterLink>
    </template>
  </AuthLayout>
</template>
