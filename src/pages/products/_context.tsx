import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAppContext } from '@/app-context'
import type { Product } from '@/types/product'
import { deleteProduct, getProducts } from '@/services/product'
import { errorMessage } from '@/utils/error'

interface ProductsContextValue {
  products: Product[]
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
  deleteTarget: Product | null
  deleteBusy: boolean
  openDelete: (product: Product) => void
  closeDelete: () => void
  confirmDelete: () => Promise<void>
}

const PageContext = createContext<ProductsContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useAppContext()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const token = session?.access_token

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!token) return
    setIsLoading(true)
    setError('')
    try {
      const { data } = await getProducts(token, signal)
      setProducts(data.products)
    } catch (error) {
      if (!signal?.aborted) setError(errorMessage(error))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [token])

  useEffect(() => {
    const controller = new AbortController()
    void handleFetch(controller.signal)
    return () => controller.abort()
  }, [handleFetch])

  const refetch = useCallback(() => handleFetch(), [handleFetch])
  const openDelete = useCallback((product: Product) => setDeleteTarget(product), [])
  const closeDelete = useCallback(() => { if (!deleteBusy) setDeleteTarget(null) }, [deleteBusy])

  const confirmDelete = useCallback(async () => {
    if (!token || !deleteTarget) return
    setDeleteBusy(true)
    try {
      await deleteProduct(token, deleteTarget.id)
      toast.success(`Produk “${deleteTarget.name}” dihapus.`)
      setDeleteTarget(null)
      await handleFetch()
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setDeleteBusy(false)
    }
  }, [token, deleteTarget, handleFetch])

  return <PageContext.Provider value={{ products, isLoading, error, refetch, deleteTarget, deleteBusy, openDelete, closeDelete, confirmDelete }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the products provider')
  return context
}

export default PageContextProvider
