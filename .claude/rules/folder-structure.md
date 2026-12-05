# Folder Structure

```
src/
├── app-context.tsx        # Global state (session, admin user, login, sign out)
├── main.tsx               # Entry point, wraps Router with AppContextProvider
├── router.tsx             # Route definitions (lazy-loaded, private routes inside AuthLayout)
├── index.css              # Tailwind import, theme tokens, base styles only
├── types/                 # TypeScript declarations (*.d.ts)
│   ├── api.d.ts           # ServiceResult<T>, QueryParams
│   ├── auth.d.ts          # AdminIdentity, AdminSession, LoginInput
│   └── <domain>.d.ts      # product.d.ts, order.d.ts, ...
├── constants/
│   └── url.ts             # ROUTES, API_ENDPOINTS
├── services/              # API call functions (one file per domain)
│   └── auth.ts
├── utils/
│   ├── api.ts             # Axios instance
│   ├── session.ts         # Supabase browser client + key guard
│   ├── error.ts           # errorMessage()
│   └── classname.ts       # cn()
├── hooks/                 # Reusable custom hooks
│   └── useTitle.ts
├── components/
│   ├── ui/                # shadcn/ui primitives
│   ├── layout/            # AuthLayout, PageLayout
│   ├── molecules/         # Reusable compound components
│   └── error/             # Error boundary / error views
└── pages/
    ├── 404.tsx
    ├── login/
    ├── home/
    └── <domain>/<feature>/
        ├── index.tsx          # Route entry, renders layout
        ├── _context.tsx       # Page-level context
        ├── _components/       # Page-specific components
        └── form/              # Add/Edit sub-page (same convention)
```

`molecules/` and `error/` are created when the first reusable component of that kind exists — do not add empty folders.
