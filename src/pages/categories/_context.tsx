import { createContext, useCallback, useContext, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAppContext } from '@/app-context'
import type { Category } from '@/types/category'
import { createCategory, deleteCategory, getCategories, updateCategory } from '@/services/category'
import { errorMessage } from '@/utils/error'

type FormTarget = { mode: 'create' } | { mode: 'edit'; category: Category }

interface CategoriesContextValue {
  categories: Category[]
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
  formTarget: FormTarget | null
  formBusy: boolean
  openCreate: () => void
  openEdit: (category: Category) => void
  closeForm: () => void
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
  deleteTarget: Category | null
  deleteBusy: boolean
  openDelete: (category: Category) => void
  closeDelete: () => void
  confirmDelete: () => Promise<void>
}

const PageContext = createContext<CategoriesContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useAppContext()
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [formTarget, setFormTarget] = useState<FormTarget | null>(null)
  const [formBusy, setFormBusy] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const token = session?.access_token

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!token) return
    setIsLoading(true)
    setError('')
    try {
      const { data } = await getCategories(token, signal)
      setCategories(data.categories)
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

  const openCreate = useCallback(() => {
    setFormTarget({ mode: 'create' })
  }, [])
  const openEdit = useCallback((category: Category) => {
    setFormTarget({ mode: 'edit', category })
  }, [])
  const closeForm = useCallback(() => {
    if (!formBusy) setFormTarget(null)
  }, [formBusy])

  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!token || !formTarget || formBusy) return
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    setFormBusy(true)
    try {
      if (formTarget.mode === 'create') {
        const { data: created } = await createCategory(token, { name })
        toast.success(`Kategori “${created.name}” ditambahkan.`)
      } else {
        const { category } = formTarget
        if (name !== category.name) await updateCategory(token, category.id, { name })
        toast.success(`Kategori “${name}” disimpan.`)
      }
      setFormTarget(null)
      await handleFetch()
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setFormBusy(false)
    }
  }, [token, formTarget, formBusy, handleFetch])

  const openDelete = useCallback((category: Category) => {
    setDeleteTarget(category)
  }, [])
  const closeDelete = useCallback(() => {
    if (!deleteBusy) setDeleteTarget(null)
  }, [deleteBusy])

  const confirmDelete = useCallback(async () => {
    if (!token || !deleteTarget) return
    setDeleteBusy(true)
    try {
      await deleteCategory(token, deleteTarget.id)
      toast.success(`Kategori “${deleteTarget.name}” dihapus.`)
      setDeleteTarget(null)
      await handleFetch()
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setDeleteBusy(false)
    }
  }, [token, deleteTarget, handleFetch])

  return <PageContext.Provider value={{
    categories, isLoading, error, refetch,
    formTarget, formBusy, openCreate, openEdit, closeForm, handleSubmit,
    deleteTarget, deleteBusy, openDelete, closeDelete, confirmDelete,
  }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the categories provider')
  return context
}

export default PageContextProvider
