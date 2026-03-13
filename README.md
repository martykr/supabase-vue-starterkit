# Supabase StarterKit

A clean, minimal Vue 3 + Supabase starter with full auth flow and account management.

## Stack

- **Vite** — build tool & dev server
- **Vue 3** — Composition API with `<script setup>`
- **Vue Router** — client-side routing with guards
- **Tailwind CSS** — utility-first styling
- **Supabase** — auth & backend

## Features

- Registration with username
- Email confirmation flow
- Login / Logout
- Forgot password + reset via email
- Account settings: update username, email, password
- Example dashboard with session data
- Route guards (`requiresAuth`, `guestOnly`)
- 404 page

## Project structure

```
src/
├── lib/
│   └── supabase.js           ← Supabase client singleton
├── composables/
│   └── useAuth.js            ← session ref + all auth functions
├── router/
│   └── index.js              ← routes with guards
├── components/
│   ├── layout/
│   │   ├── AuthLayout.vue    ← centered card layout for auth views
│   │   └── AppLayout.vue     ← top nav layout for app views
│   └── ui/
│       ├── AppButton.vue
│       ├── AppInput.vue
│       ├── AlertMessage.vue
│       └── FormField.vue
└── views/
    ├── auth/
    │   ├── LoginView.vue
    │   ├── RegisterView.vue
    │   ├── ForgotPasswordView.vue
    │   ├── ResetPasswordView.vue
    │   └── ConfirmEmailView.vue
    ├── dashboard/
    │   └── DashboardView.vue
    ├── account/
    │   └── AccountView.vue
    └── NotFoundView.vue
```

## Setup

1. **Clone and install**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Fill in your Supabase project URL and anon key from the [Supabase dashboard](https://supabase.com/dashboard).

3. **Run dev server**
   ```bash
   npm run dev
   ```

## Supabase configuration

In your Supabase project:
- Enable **Email** auth provider
- Set **Site URL** to `http://localhost:5173`
- Add `http://localhost:5173/reset-password` to **Redirect URLs**

## Architectural notes

- `initAuth()` is called **once** in `main.js` via `getSession()` before the app mounts — guards rely on this.
- `session` is a shared `ref` exported from `useAuth.js` — no Pinia needed.
- All Supabase calls live in composables. Components only import named functions.
- Layouts are wrapper components — not router-level components.
