import { createContext, useCallback, useContext, useState, type FormEvent, type ReactNode } from 'react'
import { useAppContext } from '@/app-context'
import { requestPasswordReset } from '@/services/auth'
import { errorMessage } from '@/utils/error'

interface ForgotPasswordContextValue {
  busy: boolean
  error: string
  sentTo: string
  isConfigured: boolean
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
  reset: () => void
}
const PageContext = createContext<ForgotPasswordContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { isConfigured } = useAppContext()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sentTo, setSentTo] = useState('')

  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    const email = String(new FormData(event.currentTarget).get('email')).trim()
    setBusy(true)
    setError('')
    try {
      await requestPasswordReset(email)
      setSentTo(email)
    } catch (error) { setError(errorMessage(error)) }
    finally { setBusy(false) }
  }, [busy])

  const reset = useCallback(() => { setSentTo(''); setError('') }, [])

  return <PageContext.Provider value={{ busy, error, sentTo, isConfigured, handleSubmit, reset }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the forgot password provider')
  return context
}

export default PageContextProvider
