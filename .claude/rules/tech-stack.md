# Tech Stack

- React 19 + TypeScript (strict mode)
- Vite 8, Node 24 (`.nvmrc`)
- React Router 8 (`react-router`), lazy-loaded routes
- Tailwind CSS 4 (`@tailwindcss/vite`) + local shadcn/ui components (`components.json`)
- Radix UI primitives, `class-variance-authority`, `clsx`, `tailwind-merge` (`cn()` in `src/utils/classname.ts`)
- Axios 1.x for the Lunika Fastify API
- `@supabase/supabase-js` for browser auth (email + password)
- Prettier (no semicolons, single quotes, 2-space indent)

No Biome design system, no Google OAuth, no js-cookie — Supabase manages the session.

## Environment Variables

| Variable                        | Purpose                            |
| ------------------------------- | ---------------------------------- |
| `VITE_API_URL`                  | Lunika API base URL                |
| `VITE_SUPABASE_URL`             | Supabase project URL               |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (browser) key |

`src/utils/session.ts` refuses `sb_secret_` and service-role JWTs; keep that guard.
