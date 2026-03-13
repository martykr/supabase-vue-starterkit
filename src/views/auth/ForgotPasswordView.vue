<script setup>
import { ref } from 'vue'
import { sendPasswordResetEmail } from '@/composables/useAuth'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import FormField from '@/components/ui/FormField.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'

const email = ref('')
const loading = ref(false)
const error = ref('')
const sent = ref(false)

async function handleSubmit() {
  error.value = ''
  loading.value = true
  try {
    await sendPasswordResetEmail(email.value)
    sent.value = true
  } catch (err) {
    error.value = err.message ?? 'Could not send reset email. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Reset your password" subtitle="We'll send you a link to reset it.">
    <div v-if="sent" class="flex flex-col gap-4">
      <AlertMessage type="success" :message="`A password reset link has been sent to ${email}.`" />
      <p class="text-sm text-stone-500">Didn't receive it? Check your spam folder or try again.</p>
    </div>

    <form v-else @submit.prevent="handleSubmit" class="flex flex-col gap-4">
      <AlertMessage type="error" :message="error" />

      <FormField label="Email" id="email">
        <AppInput id="email" v-model="email" type="email" placeholder="you@example.com" :disabled="loading" />
      </FormField>

      <AppButton type="submit" :loading="loading" :full="true">
        Send reset link
      </AppButton>
    </form>

    <template #footer>
      <RouterLink to="/login" class="font-medium text-stone-800 hover:underline">Back to sign in</RouterLink>
    </template>
  </AuthLayout>
</template>
