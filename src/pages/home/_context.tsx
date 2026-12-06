import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { useSearchParams } from 'react-router'
import { useAppContext } from '@/app-context'
import { getDashboard } from '@/services/dashboard'
import type { DashboardOverview } from '@/types/dashboard'
import { errorMessage } from '@/utils/error'

const useOverview = () => {
  const { session } = useAppContext()
  const [params, setParams] = useSearchParams()
  const days = params.get('days') === '30' ? 30 : 7
  const metric: 'orders' | 'revenue' =
    params.get('metric') === 'revenue' ? 'revenue' : 'orders'
  const [data, setData] = useState<DashboardOverview | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const token = session?.access_token
  const load = useCallback(
    async (signal?: AbortSignal) => {
      if (!token) return
      setLoading(true)
      setError('')
      try {
        const result = await getDashboard(token, days, signal)
        if (!signal?.aborted) setData(result.data)
      } catch (error) {
        if (!signal?.aborted) setError(errorMessage(error))
      } finally {
        if (!signal?.aborted) setLoading(false)
      }
    },
    [token, days],
  )
  useEffect(() => {
    const controller = new AbortController()
    void load(controller.signal)
    return () => controller.abort()
  }, [load])
  const changeFilter = useCallback(
    (key: string, value: string) =>
      setParams((previous) => {
        previous.set(key, value)
        return previous
      }),
    [setParams],
  )
  const retry = useCallback(() => {
    void load()
  }, [load])
  return { data, loading, error, days, metric, changeFilter, retry }
}
const PageContext = createContext<ReturnType<typeof useOverview> | null>(null)
const PageContextProvider = ({ children }: { children: ReactNode }) => (
  <PageContext.Provider value={useOverview()}>{children}</PageContext.Provider>
)
export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the home provider')
  return context
}
export default PageContextProvider
