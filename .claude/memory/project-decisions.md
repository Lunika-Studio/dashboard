# Project Decisions

Decisions not obvious from the code.

## Template

```
### [Decision Title]
- **Date:** YYYY-MM-DD
- **Status:** accepted | superseded | deprecated
- **Decision:**
- **Why:**
- **Alternatives rejected:**
- **Applies to:**
```

## Decisions

### Structure follows Bareksa `bareksa-sabo`
- **Date:** 2026-12-05
- **Status:** accepted
- **Decision:** `app-context.tsx`, `router.tsx`, `services/`, `utils/api.ts`, page folders with `_context.tsx` + `_components/`
- **Why:** Owner wants Lunika to match Bareksa React/Vite projects
- **Alternatives rejected:** Feature-sliced / app-router-like layout
- **Applies to:** whole `src/`

### Tailwind 4 + shadcn/ui instead of Biome
- **Date:** 2026-12-05
- **Status:** accepted
- **Decision:** Local shadcn/ui primitives replace the Bareksa Biome design system
- **Why:** Biome is an internal Bareksa package; Lunika is a separate product
- **Applies to:** `src/components/ui/`

### Supabase Auth + API-verified admin
- **Date:** 2026-12-05
- **Status:** accepted
- **Decision:** Browser signs in with Supabase (publishable key); API verifies `public.admin_users` on every privileged call
- **Why:** No privileged keys in the browser; authorization owned by the API
- **Alternatives rejected:** Cookie token via js-cookie + custom auth (Bareksa pattern) — unnecessary with Supabase
- **Applies to:** `app-context.tsx`, `services/auth.ts`, `AuthLayout`

### Login page is a folder
- **Date:** 2026-12-05
- **Status:** accepted
- **Decision:** `pages/login/` with `_context.tsx` instead of sabo's single `login.tsx`
- **Why:** Same page convention everywhere
- **Applies to:** `src/pages/login/`
