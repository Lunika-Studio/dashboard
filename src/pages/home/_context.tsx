import { createContext, useContext, type ReactNode } from 'react'
import { useAppContext } from '@/app-context'

interface HomeContextValue {
  email: string | null
  isOwner: boolean
}
const PageContext = createContext<HomeContextValue | null>(null)
const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAppContext()
  return <PageContext.Provider value={{ email: user?.email ?? null, isOwner: user?.role === 'owner' }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the home provider')
  return context
}
export default PageContextProvider
