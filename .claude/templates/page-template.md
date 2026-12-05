# Page Template

## `src/pages/<domain>/<feature>/index.tsx`

```tsx
import PageLayout from '@/components/layout/page-layout'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const Page<Name> = () => {
  useTitle('<Judul>')
  return (
    <PageContextProvider>
      <PageLayout title="<Judul>">
        <PageContent />
      </PageLayout>
    </PageContextProvider>
  )
}
export default Page<Name>
```

## `_context.tsx`

```tsx
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { useAppContext } from '@/app-context'
import { get<Name>List } from '@/services/<domain>'
import type { <Item> } from '@/types/<domain>'
import { errorMessage } from '@/utils/error'

interface PageContextValue {
  items: <Item>[]
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
}

const PageContext = createContext<PageContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useAppContext()
  const [items, setItems] = useState<<Item>[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!session) return
    setIsLoading(true)
    setError('')
    try {
      const { data } = await get<Name>List(session.access_token, signal)
      setItems(data)
    } catch (error) {
      if (!signal?.aborted) setError(errorMessage(error))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [session])

  useEffect(() => {
    const controller = new AbortController()
    void handleFetch(controller.signal)
    return () => controller.abort()
  }, [handleFetch])

  return <PageContext.Provider value={{ items, isLoading, error, refetch: () => handleFetch() }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the <name> provider')
  return context
}

export default PageContextProvider
```

## `_components/page-content.tsx`

```tsx
import { Button } from '@/components/ui/button'
import { usePageContext } from '../_context'

const PageContent = () => {
  const { items, isLoading, error, refetch } = usePageContext()

  if (isLoading) return <p role="status">Memuat data…</p>
  if (error) return <div><p role="alert">{error}</p><Button onClick={refetch}>Coba lagi</Button></div>
  if (items.length === 0) return <p>Belum ada data.</p>

  return <ul>{items.map(item => <li key={item.id}>{item.name}</li>)}</ul>
}
export default PageContent
```
