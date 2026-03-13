<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { updatePassword } from '@/composables/useAuth'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import FormField from '@/components/ui/FormField.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'

const router = useRouter()

const password = ref('')
const confirm = ref('')
const loading = ref(false)
const error = ref('')
const success = ref(false)

async function handleSubmit() {
  error.value = ''
  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters.'
    return
  }
  if (password.value !== confirm.value) {
    error.value = 'Passwords do not match.'
    return
  }
  loading.value = true
  try {
    await updatePassword(password.value)
    success.value = true
    setTimeout(() => router.push({ name: 'Dashboard' }), 2000)
  } catch (err) {
    error.value = err.message ?? 'Could not update password. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Set new password" subtitle="Choose a strong password for your account.">
    <div v-if="success">
      <AlertMessage type="success" message="Password updated! Redirecting to your dashboard…" />
    </div>

    <form v-else @submit.prevent="handleSubmit" class="flex flex-col gap-4">
      <AlertMessage type="error" :message="error" />

      <FormField label="New password" id="password">
        <AppInput id="password" v-model="password" type="password" placeholder="Min. 6 characters" :disabled="loading" />
      </FormField>

      <FormField label="Confirm password" id="confirm">
        <AppInput id="confirm" v-model="confirm" type="password" placeholder="Repeat your password" :disabled="loading" />
      </FormField>

      <AppButton type="submit" :loading="loading" :full="true">
        Update password
      </AppButton>
    </form>
  </AuthLayout>
</template>
