# Architecture

## Global State: `app-context.tsx`

Single source of truth for global state.

| Value           | Type                                     | Description                                   |
| --------------- | ---------------------------------------- | --------------------------------------------- |
| `user`          | `AdminIdentity \| null`                  | Admin verified by `GET /v1/admin/me`          |
| `session`       | `AdminSession \| null`                   | Supabase session (access token)               |
| `isAuthLoading` | boolean                                  | Session init or admin check in progress       |
| `isConfigured`  | boolean                                  | Supabase env present and key is publishable   |
| `authError`     | string                                   | Readable auth/access error                    |
| `login`         | `(input: LoginInput) => Promise<void>`   | Supabase password sign-in                     |
| `handleSignOut` | `() => Promise<void>`                    | Local sign-out, clears user/session           |
| `retryAccess`   | `() => void`                             | Re-run the admin check                        |

When adding cross-page state, extend `app-context.tsx`. Never scatter global state elsewhere.

## Auth Flow

1. `login()` → `signIn()` (Supabase) → `onAuthStateChange` updates `session`.
2. `session` change → `getAdminProfile(access_token)` → API checks `public.admin_users`.
3. `AuthLayout`: loading → spinner text; no session → `/login`; session but no admin → access message with retry/sign out; otherwise `<Outlet />`.

Admin access is decided by the API, never only by the browser.

## API Layer

### Axios instance (`src/utils/api.ts`)

- Base URL: `VITE_API_URL` (default `http://127.0.0.1:4000`)
- Endpoints include the version prefix: `API_ENDPOINTS.X = '/v1/...'` in `src/constants/url.ts`
- Auth header is passed per request (`Authorization: Bearer <session.access_token>`)
- API errors have shape `{ error: { code, message }, requestId }`

### Service functions (`src/services/*.ts`)

One file per domain. Each returns `Promise<{ data: T; status: boolean }>` and **rejects** on failure.

```ts
export const getProducts = (token: string, params: QueryParams): Promise<ServiceResult<ProductList>> =>
  new Promise((resolve, reject) => {
    api.get<ProductList>(API_ENDPOINTS.PRODUCTS, { params, headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })
```

Never call `axios` or `supabase` directly from pages or components.

## Routing

- `src/router.tsx` defines all routes, paths from `ROUTES`
- Private routes nested in `<Route element={<AuthLayout />}>`
- Pages lazy-loaded with `React.lazy()` + `<Suspense>`
- Unmatched routes → `pages/404.tsx`
