---
name: page
description: Conventions for creating or changing dashboard pages under src/pages/ (list, form, detail). Use when adding a page, route, page context, or page components.
---

# Page Skill

## List Page Structure

```
src/pages/<domain>/<feature>/
├── index.tsx              # useTitle + PageContextProvider + PageLayout
├── _context.tsx           # params, fetch, handlers, modal state
└── _components/
    └── page-content.tsx   # toolbar, table/list, pagination, dialogs
```

### index.tsx

```tsx
import PageLayout from '@/components/layout/page-layout'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageProduk = () => {
  useTitle('Produk')
  return (
    <PageContextProvider>
      <PageLayout title="Produk">
        <PageContent />
      </PageLayout>
    </PageContextProvider>
  )
}
export default PageProduk
```

### _context.tsx

```tsx
const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useAppContext()
  const [searchParams, setSearchParams] = useSearchParams()
  const [items, setItems] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const page = Number(searchParams.get('page') || '1')

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!session) return
    setIsLoading(true)
    setError('')
    try {
      const { data } = await getProducts(session.access_token, { page }, signal)
      setItems(data.items)
    } catch (error) {
      if (!signal?.aborted) setError(errorMessage(error))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [session, page])

  useEffect(() => {
    const controller = new AbortController()
    void handleFetch(controller.signal)
    return () => controller.abort()
  }, [handleFetch])

  const setPage = useCallback((next: number) => setSearchParams(prev => {
    prev.set('page', String(next))
    return prev
  }), [setSearchParams])

  return <PageContext.Provider value={{ items, isLoading, error, page, setPage, refetch: handleFetch }}>{children}</PageContext.Provider>
}
```

- Filters/pagination live in URL search params so refresh and back keep state.
- Debounce free-text search before fetching.
- Handlers are `useCallback`.

### page-content.tsx

Render states in this order with early returns or `if/else` (no nested ternaries):

1. `isLoading` → `<p role="status">Memuat …</p>` (or skeleton)
2. `error` → `<p role="alert">{error}</p>` + "Coba lagi" button calling `refetch`
3. `items.length === 0` → honest empty state with the next action ("Tambah produk")
4. data → list/table + pagination

## Form Page Structure

```
src/pages/<domain>/<feature>/form/
├── index.tsx              # useTitle('Tambah …' | 'Ubah …')
├── _context.tsx           # useParams id → add vs edit, form state, submit
└── _components/page-content.tsx
```

- Disable submit while saving; show field errors from the API.
- Money fields are integer IDR.

## Detail Page

```
src/pages/<domain>/<feature>/detail/  (route `/<feature>/:id`)
├── index.tsx
├── _context.tsx           # fetch by id
└── _components/page-content.tsx
```

## Confirmation Dialog

Destructive or irreversible actions (delete product, confirm payment, cancel order) require a dialog that names the item and the consequence. Payment confirmation is always an explicit admin click — never automatic on receipt upload.

## Register the Route

Add the path to `ROUTES` in `src/constants/url.ts`, lazy import in `src/router.tsx`, and nest private pages inside the `AuthLayout` route.
