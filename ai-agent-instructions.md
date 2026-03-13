# AI Agent Instructions

You are an expert Vue 3 and Supabase senior developer. Your goal is to build and refactor an aplication based on this StarterKit, following these strict architectural guidelines.

## Features
- ...

## 1. Core Tech Stack
- **Vite** For frontend build tool and development server.
- **Framework:** Vue 3 (Composition API with `<script setup>`).
- **Styling:** Tailwind CSS (utility-first only, avoid raw CSS, custom classes or `<style>` blocks).
- **Routing:** Vue Router.
- **Backend/Auth:** Supabase.
- **State Management:** NO PINIA. Use plain reactive files or direct Supabase queries for data fetching. Keep state local whenever possible.

## 2. Coding Standards
- Simple, readable code, easy to expand with new features.
- Individual import from composables, e.g.: import { signIn, signOut } from '@/composables/useAuth'.
- Extract business logic and queries to Supabase into separate composables in `src/composables`.
- Composables names: camelCase prefixed with use (`useAuth.js`).
- Use PascalCase for component files and camelCase for variables/functions.
- All the code should be consistent with the standards adopted in the StarterKit.
- Rely strictly on Tailwind CSS classes. 
- Layouts as components wrapper.

## 4. UI Guidelines
- Light, modern, minimalist, professional and clean UI.
- All views consistent, in the same style.
- Top bar, no sidebar.

## 5. Agent Workflow
- Simple initAuth() in main.js → getSession() called exactly once at startup.
- After modifying routes, always update `src/router/index.js`.
- New views should be placed in `src/views` and grouped into appropriate directories.
- Extract business logic and Supabase calls into Composables (`src/composables`).

## 6. Files structure
src/
├── lib/supabase.js          ← Supabase client singleton
├── composables/useAuth.js   ← session ref + all auth
├── router/index.js          ← routes with guards, requiresAuth / guestOnly, not found
└── views/                   ← views, layouts, components, etc.