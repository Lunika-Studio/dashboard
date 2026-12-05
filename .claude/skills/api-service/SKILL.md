---
name: api-service
description: Pattern for creating or extending API service files in src/services/. Use when adding calls to the Lulika API or Supabase auth.
---

# API Service Skill

## File location

`src/services/<domain>.ts` — one file per domain. Endpoint paths go in `API_ENDPOINTS` (`src/constants/url.ts`), types in `src/types/<domain>.d.ts`.

## Standard Pattern

```ts
import type { ServiceResult } from '@/types/api'
import type { ProductList, ProductQuery } from '@/types/product'
import { API_ENDPOINTS } from '@/constants/url'
import { api } from '@/utils/api'

export const getProducts = (token: string, params: ProductQuery, signal?: AbortSignal): Promise<ServiceResult<ProductList>> =>
  new Promise((resolve, reject) => {
    api.get<ProductList>(API_ENDPOINTS.PRODUCTS, { params, signal, headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })
```

## Rules

- Return `Promise<{ data: T; status: boolean }>`; **reject** on failure (callers `try/catch` + `errorMessage`).
- Privileged endpoints always send `Authorization: Bearer <session.access_token>`.
- Accept an optional `AbortSignal` for effect-driven requests.
- No inline URL strings — use `API_ENDPOINTS`.
- Named exports only.
- Supabase auth calls (`supabase.auth.*`) also live only in services (`auth.ts`) and throw an Indonesian `Error` message.
- Never call services from presentational components — consume via `_context.tsx` or hooks.

## File Upload (payment proofs / product images)

1. Ask the API for a signed upload URL (API checks admin/order authorization).
2. Upload the file to the signed URL.
3. Send the resulting storage path to the domain endpoint.

Never upload with a privileged key from the browser.
