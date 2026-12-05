import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { useAppContext } from '@/app-context'
import { errorMessage } from '@/utils/error'

interface HomeContextValue {
  email: string | null
  isOwner: boolean
  busy: boolean
  error: string
  logout: () => Promise<void>
}
const PageContext = createContext<HomeContextValue | null>(null)
const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { user, handleSignOut } = useAppContext()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const logout = useCallback(async () => {
    setBusy(true)
    try { await handleSignOut() } catch (error) { setError(errorMessage(error)) }
    finally { setBusy(false) }
  }, [handleSignOut])
  return <PageContext.Provider value={{ email: user?.email ?? null, isOwner: user?.role === 'owner', busy, error, logout }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the home provider')
  return context
}
export default PageContextProvider
