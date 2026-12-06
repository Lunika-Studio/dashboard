import { createContext, useCallback, useContext, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { useAppContext } from '@/app-context'
import { ROUTES } from '@/constants/url'
import { errorMessage } from '@/utils/error'

interface LoginContextValue {
  passwordVisible: boolean
  togglePassword: () => void
  busy: boolean
  error: string
  isConfigured: boolean
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
}
const PageContext = createContext<LoginContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { login, isConfigured } = useAppContext()
  const navigate = useNavigate()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const togglePassword = useCallback(() => setPasswordVisible(value => !value), [])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    const values = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      await login({ email: String(values.get('email')).trim(), password: String(values.get('password')) })
      navigate(ROUTES.HOME, { replace: true })
    } catch (error) { setError(errorMessage(error)) }
    finally { setBusy(false) }
  }, [busy, login, navigate])
  return <PageContext.Provider value={{ passwordVisible, togglePassword, busy, error, isConfigured, handleSubmit }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the login provider')
  return context
}

export default PageContextProvider
