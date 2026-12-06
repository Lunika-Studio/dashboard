# Lunika Dashboard — Agent Rules

Admin dashboard for Lunika Studio. Structure follows Bareksa `bareksa-sabo` (React + Vite). Detailed rules live in `.claude/rules/`; this file is the summary every agent reads first.

## Tech Stack

- React 19 + TypeScript (strict mode), Vite 8, Node 24
- React Router 8 (lazy-loaded routes, `react-router` package)
- Tailwind CSS 4 + local shadcn/ui primitives (`src/components/ui/`)
- Axios (`src/utils/api.ts`) for the Lunika Fastify API
- Supabase JS — browser auth only, **publishable key only**

## Folder Structure

```
src/
├── app-context.tsx        # Global state: Supabase session, admin user, login/logout
├── main.tsx               # Entry, wraps Router with AppContextProvider
├── router.tsx             # Route definitions (lazy + Suspense, AuthLayout for private routes)
├── index.css              # Tailwind import + theme tokens + base styles only
├── types/                 # *.d.ts declarations (api.d.ts, auth.d.ts, <domain>.d.ts)
├── constants/             # url.ts (ROUTES, API_ENDPOINTS), other static values
├── services/              # API calls, one file per domain (auth.ts, ...)
├── utils/                 # api.ts (axios), session.ts (supabase client), error.ts, classname.ts
├── hooks/                 # Reusable hooks (useTitle, ...)
├── components/
│   ├── ui/                # shadcn/ui primitives (button, input, label, ...)
│   ├── layout/            # AuthLayout, PageLayout
│   ├── molecules/         # Reusable compound components (create when needed)
│   └── error/             # Error boundary / error views (create when needed)
└── pages/
    ├── 404.tsx
    ├── login/             # index.tsx + _context.tsx + _components/
    ├── home/
    └── <domain>/<feature>/
        ├── index.tsx      # Route entry: useTitle + PageContextProvider + PageLayout
        ├── _context.tsx   # Page state, fetch, handlers
        └── _components/   # page-content.tsx + page-only components
```

## Core Rules

- **shadcn/ui first:** use shadcn/ui for every component; build custom ones only when shadcn has no equivalent. See `.claude/rules/conventions.md`.
- Global state only in `app-context.tsx`; page state only in the page's `_context.tsx`.
- Pages/components never call `axios` or `supabase` directly — always through `src/services/`.
- Services return `Promise<{ data: T; status: boolean }>` and **reject** on failure; callers `try/catch` and show `errorMessage(error)`.
- Every privileged request sends the Supabase access token as `Authorization: Bearer <token>`; the API verifies admin membership. Never decide admin access purely in the browser.
- Only `VITE_SUPABASE_PUBLISHABLE_KEY` may enter the bundle. Never `sb_secret_` / service-role keys.
- Payment receipts never auto-confirm a payment — require an explicit admin action.
- Indonesian UI copy. Integer IDR. No invented products, metrics, banking data, or credentials.
- Every data view has loading, error, and empty states.
- Components: arrow functions, typed props, default export for components/providers, named export for hooks/utils/services.
- Tailwind only; theme tokens in `src/index.css`. No inline styles unless unavoidable.
- No nested ternaries, no `any`, `async/await` at call sites, no semicolons, single quotes.
- Read `docs/DESIGN.md` before UI changes (antislop "During" mode was selected for this project).

## Environment Variables

| Variable                        | Purpose                              |
| ------------------------------- | ------------------------------------ |
| `VITE_API_URL`                  | Lunika API base URL                  |
| `VITE_SUPABASE_URL`             | Supabase project URL                 |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (browser) key   |

## Verify

Run `npm run typecheck` and `npm run build`. For UI changes, verify interactions and loading/error/empty states in the browser and record the scope in `docs/VERIFICATION.md`.

## Skills & Commands

- `.claude/skills/page` — new/changed pages under `src/pages/`
- `.claude/skills/api-service` — new/changed files in `src/services/`
- `.claude/skills/commit`, `.claude/skills/merge-request`
- `.claude/commands/new-page.md`, `.claude/commands/new-service.md`
- Agents: `bug-hunter`, `frontend-reviewer`, `refactorer`
