import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAppContext } from '@/app-context'
import type { ShippingCourier } from '@/types/shipping-courier'
import { getShippingCouriers, updateShippingCourier } from '@/services/shipping-courier'
import { errorMessage } from '@/utils/error'

interface CouriersContextValue {
  couriers: ShippingCourier[]
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
  /** Kode kurir yang sedang disimpan; tombolnya dinonaktifkan sementara. */
  busyCode: string | null
  setActive: (courier: ShippingCourier, active: boolean) => Promise<void>
}

const PageContext = createContext<CouriersContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useAppContext()
  const [couriers, setCouriers] = useState<ShippingCourier[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyCode, setBusyCode] = useState<string | null>(null)
  const token = session?.access_token

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!token) return
    setIsLoading(true)
    setError('')
    try {
      const { data } = await getShippingCouriers(token, signal)
      setCouriers(data.couriers)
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

  const setActive = useCallback(async (courier: ShippingCourier, active: boolean) => {
    if (!token || busyCode) return
    setBusyCode(courier.code)
    try {
      const { data } = await updateShippingCourier(token, courier.code, active)
      setCouriers(current => current.map(item => item.code === data.code ? data : item))
      toast.success(`${data.name} ${data.active ? 'diaktifkan' : 'dimatikan'}.`)
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setBusyCode(null)
    }
  }, [token, busyCode])

  return <PageContext.Provider value={{ couriers, isLoading, error, refetch, busyCode, setActive }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the couriers provider')
  return context
}

export default PageContextProvider
