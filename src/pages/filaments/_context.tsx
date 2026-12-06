import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAppContext } from '@/app-context'
import type { Filament, FilamentInput } from '@/types/filament'
import { createFilament, deleteFilament, getFilaments, updateFilament } from '@/services/filament'
import { errorMessage } from '@/utils/error'

type FormTarget = { mode: 'create' } | { mode: 'edit'; filament: Filament }

interface FilamentsContextValue {
  filaments: Filament[]
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
  formTarget: FormTarget | null
  formBusy: boolean
  openCreate: () => void
  openEdit: (filament: Filament) => void
  closeForm: () => void
  handleSubmit: (input: Required<FilamentInput>) => Promise<void>
  deleteTarget: Filament | null
  deleteBusy: boolean
  openDelete: (filament: Filament) => void
  closeDelete: () => void
  confirmDelete: () => Promise<void>
}

const PageContext = createContext<FilamentsContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useAppContext()
  const [filaments, setFilaments] = useState<Filament[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [formTarget, setFormTarget] = useState<FormTarget | null>(null)
  const [formBusy, setFormBusy] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Filament | null>(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const token = session?.access_token

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!token) return
    setIsLoading(true)
    setError('')
    try {
      const { data } = await getFilaments(token, signal)
      setFilaments(data.filaments)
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
  const openEdit = useCallback((filament: Filament) => {
    setFormTarget({ mode: 'edit', filament })
  }, [])
  const closeForm = useCallback(() => {
    if (!formBusy) setFormTarget(null)
  }, [formBusy])

  const handleSubmit = useCallback(async (input: Required<FilamentInput>) => {
    if (!token || !formTarget || formBusy) return
    setFormBusy(true)
    try {
      if (formTarget.mode === 'create') {
        await createFilament(token, input)
        toast.success(`Filament “${input.name}” ditambahkan.`)
      } else {
        await updateFilament(token, formTarget.filament.id, input)
        toast.success(`Filament “${input.name}” disimpan.`)
      }
      setFormTarget(null)
      await handleFetch()
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setFormBusy(false)
    }
  }, [token, formTarget, formBusy, handleFetch])

  const openDelete = useCallback((filament: Filament) => {
    setDeleteTarget(filament)
  }, [])
  const closeDelete = useCallback(() => {
    if (!deleteBusy) setDeleteTarget(null)
  }, [deleteBusy])

  const confirmDelete = useCallback(async () => {
    if (!token || !deleteTarget) return
    setDeleteBusy(true)
    try {
      await deleteFilament(token, deleteTarget.id)
      toast.success(`Filament “${deleteTarget.name}” dihapus.`)
      setDeleteTarget(null)
      await handleFetch()
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setDeleteBusy(false)
    }
  }, [token, deleteTarget, handleFetch])

  return <PageContext.Provider value={{
    filaments, isLoading, error, refetch,
    formTarget, formBusy, openCreate, openEdit, closeForm, handleSubmit,
    deleteTarget, deleteBusy, openDelete, closeDelete, confirmDelete,
  }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the filaments provider')
  return context
}

export default PageContextProvider
