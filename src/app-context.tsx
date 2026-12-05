import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AdminIdentity, AdminSession, LoginInput } from '@/types/auth'
import { getAdminProfile, getCurrentSession, signIn, signOut, subscribeToSession } from '@/services/auth'
import { errorMessage } from '@/utils/error'
import { isAuthConfigured } from '@/utils/session'

interface AppContextValue {
  user: AdminIdentity | null
  session: AdminSession | null
  isAuthLoading: boolean
  isConfigured: boolean
  authError: string
  login: (input: LoginInput) => Promise<void>
  handleSignOut: () => Promise<void>
  retryAccess: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

const AppContextProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<AdminSession | null>(null)
  const [user, setUser] = useState<AdminIdentity | null>(null)
  const [initializing, setInitializing] = useState(isAuthConfigured)
  const [checking, setChecking] = useState(false)
  const [authError, setAuthError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true
    let sessionChanged = false
    const unsubscribe = subscribeToSession(next => {
      if (!active) return
      sessionChanged = true
      setSession(next)
      setInitializing(false)
    })
    const initialize = async () => {
      try {
        const current = await getCurrentSession()
        if (active && !sessionChanged) setSession(current)
      } catch (error) {
        if (active) setAuthError(errorMessage(error))
      } finally { if (active) setInitializing(false) }
    }
    void initialize()
    return () => { active = false; unsubscribe() }
  }, [])

  useEffect(() => {
    let active = true
    const controller = new AbortController()
    setUser(null)
    setAuthError('')
    if (!session) { setChecking(false); return }
    setChecking(true)
    const verify = async () => {
      try {
        const { data } = await getAdminProfile(session.access_token, controller.signal)
        if (active) setUser(data)
      } catch (error) {
        if (active) setAuthError(errorMessage(error))
      } finally { if (active) setChecking(false) }
    }
    void verify()
    return () => { active = false; controller.abort() }
  }, [session, retry])

  const login = useCallback(async (input: LoginInput) => { await signIn(input) }, [])
  const handleSignOut = useCallback(async () => {
    await signOut()
    setSession(null)
    setUser(null)
    setAuthError('')
  }, [])
  const retryAccess = useCallback(() => setRetry(value => value + 1), [])

  return <AppContext.Provider value={{ user, session, isAuthLoading: initializing || checking, isConfigured: isAuthConfigured, authError, login, handleSignOut, retryAccess }}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext requires AppContextProvider')
  return context
}

export default AppContextProvider
