import { createContext, useCallback, useContext, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { useAppContext } from '@/app-context'
import { ROUTES } from '@/constants/url'
import { updatePassword } from '@/services/auth'
import { errorMessage } from '@/utils/error'

export const MIN_PASSWORD_LENGTH = 10

interface SetPasswordContextValue {
  email: string | null
  busy: boolean
  error: string
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
}
const PageContext = createContext<SetPasswordContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAppContext()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    const values = new FormData(event.currentTarget)
    const password = String(values.get('password'))
    if (password.length < MIN_PASSWORD_LENGTH) return setError(`Password minimal ${MIN_PASSWORD_LENGTH} karakter.`)
    if (password !== String(values.get('confirm'))) return setError('Konfirmasi password belum sama.')
    setBusy(true)
    setError('')
    try {
      await updatePassword(password)
      navigate(ROUTES.HOME, { replace: true })
    } catch (error) { setError(errorMessage(error)) }
    finally { setBusy(false) }
  }, [busy, navigate])
  return <PageContext.Provider value={{ email: user?.email ?? null, busy, error, handleSubmit }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the set password provider')
  return context
}
export default PageContextProvider
