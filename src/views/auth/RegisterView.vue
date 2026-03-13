<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signUp } from '@/composables/useAuth'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import FormField from '@/components/ui/FormField.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'

const router = useRouter()

const username = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const success = ref(false)

async function handleSubmit() {
  error.value = ''
  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters.'
    return
  }
  loading.value = true
  try {
    await signUp({ email: email.value, password: password.value, username: username.value })
    success.value = true
  } catch (err) {
    error.value = err.message ?? 'Registration failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Create an account" subtitle="Start building with Supabase today.">
    <!-- Post-registration confirmation message -->
    <div v-if="success" class="flex flex-col gap-4">
      <AlertMessage type="success" message="Account created! Check your email to confirm your address." />
      <AppButton variant="secondary" :full="true" @click="router.push({ name: 'Login' })">
        Go to sign in
      </AppButton>
    </div>

    <form v-else @submit.prevent="handleSubmit" class="flex flex-col gap-4">
      <AlertMessage type="error" :message="error" />

      <FormField label="Username" id="username">
        <AppInput id="username" v-model="username" placeholder="johndoe" :disabled="loading" />
      </FormField>

      <FormField label="Email" id="email">
        <AppInput id="email" v-model="email" type="email" placeholder="you@example.com" :disabled="loading" />
      </FormField>

      <FormField label="Password" id="password">
        <AppInput id="password" v-model="password" type="password" placeholder="Min. 6 characters" :disabled="loading" />
      </FormField>

      <AppButton type="submit" :loading="loading" :full="true">
        Create account
      </AppButton>
    </form>

    <template #footer>
      Already have an account?
      <RouterLink to="/login" class="font-medium text-stone-800 hover:underline ml-1">Sign in</RouterLink>
    </template>
  </AuthLayout>
</template>
