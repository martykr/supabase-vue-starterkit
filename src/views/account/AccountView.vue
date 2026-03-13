<script setup>
import { ref, computed } from 'vue'
import { session, updateUsername, updateEmail, updatePassword } from '@/composables/useAuth'
import AppLayout from '@/components/layout/AppLayout.vue'
import FormField from '@/components/ui/FormField.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'

// ── Username ───────────────────────────────────────────────────
const newUsername = ref(session.value?.user?.user_metadata?.username ?? '')
const usernameLoading = ref(false)
const usernameError = ref('')
const usernameSuccess = ref('')

async function handleUpdateUsername() {
  usernameError.value = ''
  usernameSuccess.value = ''
  if (!newUsername.value.trim()) {
    usernameError.value = 'Username cannot be empty.'
    return
  }
  usernameLoading.value = true
  try {
    await updateUsername(newUsername.value.trim())
    usernameSuccess.value = 'Username updated successfully.'
  } catch (err) {
    usernameError.value = err.message ?? 'Could not update username.'
  } finally {
    usernameLoading.value = false
  }
}

// ── Email ──────────────────────────────────────────────────────
const newEmail = ref(session.value?.user?.email ?? '')
const emailLoading = ref(false)
const emailError = ref('')
const emailSuccess = ref('')

async function handleUpdateEmail() {
  emailError.value = ''
  emailSuccess.value = ''
  emailLoading.value = true
  try {
    await updateEmail(newEmail.value.trim())
    emailSuccess.value = 'Confirmation sent to your new email address.'
  } catch (err) {
    emailError.value = err.message ?? 'Could not update email.'
  } finally {
    emailLoading.value = false
  }
}

// ── Password ───────────────────────────────────────────────────
const newPassword = ref('')
const confirmPassword = ref('')
const passwordLoading = ref(false)
const passwordError = ref('')
const passwordSuccess = ref('')

async function handleUpdatePassword() {
  passwordError.value = ''
  passwordSuccess.value = ''
  if (newPassword.value.length < 6) {
    passwordError.value = 'Password must be at least 6 characters.'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = 'Passwords do not match.'
    return
  }
  passwordLoading.value = true
  try {
    await updatePassword(newPassword.value)
    passwordSuccess.value = 'Password updated successfully.'
    newPassword.value = ''
    confirmPassword.value = ''
  } catch (err) {
    passwordError.value = err.message ?? 'Could not update password.'
  } finally {
    passwordLoading.value = false
  }
}
</script>

<template>
  <AppLayout>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-semibold text-stone-900">Account settings</h1>
      <p class="mt-1 text-sm text-stone-500">Manage your profile and security preferences.</p>
    </div>

    <div class="flex flex-col gap-5 max-w-xl ml-auto">
      <!-- ── Update Username ──────────────────────────────────── -->
      <section class="bg-white rounded-xl border border-stone-200 p-6">
        <h2 class="text-sm font-semibold text-stone-900 mb-4">Username</h2>
        <form @submit.prevent="handleUpdateUsername" class="flex flex-col gap-4">
          <AlertMessage type="error" :message="usernameError" />
          <AlertMessage type="success" :message="usernameSuccess" />
          <FormField label="Username" id="username">
            <AppInput id="username" v-model="newUsername" placeholder="johndoe" :disabled="usernameLoading" />
          </FormField>
          <div class="flex justify-end">
            <AppButton type="submit" :loading="usernameLoading">
              Save username
            </AppButton>
          </div>
        </form>
      </section>

      <!-- ── Update Email ────────────────────────────────────── -->
      <section class="bg-white rounded-xl border border-stone-200 p-6">
        <h2 class="text-sm font-semibold text-stone-900 mb-1">Email address</h2>
        <p class="text-xs text-stone-400 mb-4">A confirmation link will be sent to the new address.</p>
        <form @submit.prevent="handleUpdateEmail" class="flex flex-col gap-4">
          <AlertMessage type="error" :message="emailError" />
          <AlertMessage type="success" :message="emailSuccess" />
          <FormField label="Email" id="email">
            <AppInput id="email" v-model="newEmail" type="email" placeholder="you@example.com" :disabled="emailLoading" />
          </FormField>
          <div class="flex justify-end">
            <AppButton type="submit" :loading="emailLoading">
              Save email
            </AppButton>
          </div>
        </form>
      </section>

      <!-- ── Update Password ────────────────────────────────── -->
      <section class="bg-white rounded-xl border border-stone-200 p-6">
        <h2 class="text-sm font-semibold text-stone-900 mb-4">Change password</h2>
        <form @submit.prevent="handleUpdatePassword" class="flex flex-col gap-4">
          <AlertMessage type="error" :message="passwordError" />
          <AlertMessage type="success" :message="passwordSuccess" />
          <FormField label="New password" id="new-password">
            <AppInput id="new-password" v-model="newPassword" type="password" placeholder="Min. 6 characters" :disabled="passwordLoading" />
          </FormField>
          <FormField label="Confirm new password" id="confirm-password">
            <AppInput id="confirm-password" v-model="confirmPassword" type="password" placeholder="Repeat your password" :disabled="passwordLoading" />
          </FormField>
          <div class="flex justify-end">
            <AppButton type="submit" :loading="passwordLoading">
              Update password
            </AppButton>
          </div>
        </form>
      </section>
    </div>
  </AppLayout>
</template>
