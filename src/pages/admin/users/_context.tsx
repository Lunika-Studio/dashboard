import { createContext, useCallback, useContext, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { useAppContext } from '@/app-context'
import type { AdminUser } from '@/types/admin-user'
import { getAdminUsers, inviteAdminUser, revokeAdminUser } from '@/services/admin-user'
import { errorMessage } from '@/utils/error'

interface AdminUsersContextValue {
  users: AdminUser[]
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
  currentUserId: string | null
  isOwner: boolean
  inviteBusy: boolean
  inviteError: string
  inviteNotice: string
  handleInvite: (event: FormEvent<HTMLFormElement>) => Promise<void>
  revokeTarget: AdminUser | null
  revokeBusy: boolean
  revokeError: string
  openRevoke: (user: AdminUser) => void
  closeRevoke: () => void
  confirmRevoke: () => Promise<void>
}

const PageContext = createContext<AdminUsersContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session, user } = useAppContext()
  const [users, setUsers] = useState<AdminUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [inviteBusy, setInviteBusy] = useState(false)
  const [inviteError, setInviteError] = useState('')
  const [inviteNotice, setInviteNotice] = useState('')
  const [revokeTarget, setRevokeTarget] = useState<AdminUser | null>(null)
  const [revokeBusy, setRevokeBusy] = useState(false)
  const [revokeError, setRevokeError] = useState('')
  const token = session?.access_token

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!token) return
    setIsLoading(true)
    setError('')
    try {
      const { data } = await getAdminUsers(token, signal)
      setUsers(data.users)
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

  const handleInvite = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!token || inviteBusy) return
    const form = event.currentTarget
    const email = String(new FormData(form).get('email')).trim()
    setInviteBusy(true)
    setInviteError('')
    setInviteNotice('')
    try {
      const { data } = await inviteAdminUser(token, email)
      if (data.emailSent) setInviteNotice(`Undangan terkirim ke ${data.user.email}. Akses aktif setelah dia membuka link di email dan mengatur password.`)
      else setInviteNotice(`${data.user.email} sudah punya akun, jadi akses admin langsung aktif tanpa email.`)
      form.reset()
      await handleFetch()
    } catch (error) {
      setInviteError(errorMessage(error))
    } finally {
      setInviteBusy(false)
    }
  }, [token, inviteBusy, handleFetch])

  const openRevoke = useCallback((target: AdminUser) => {
    setRevokeError('')
    setRevokeTarget(target)
  }, [])
  const closeRevoke = useCallback(() => {
    if (!revokeBusy) setRevokeTarget(null)
  }, [revokeBusy])

  const confirmRevoke = useCallback(async () => {
    if (!token || !revokeTarget) return
    setRevokeBusy(true)
    setRevokeError('')
    try {
      await revokeAdminUser(token, revokeTarget.id)
      setRevokeTarget(null)
      setInviteNotice('')
      await handleFetch()
    } catch (error) {
      setRevokeError(errorMessage(error))
    } finally {
      setRevokeBusy(false)
    }
  }, [token, revokeTarget, handleFetch])

  return <PageContext.Provider value={{
    users, isLoading, error, refetch, currentUserId: user?.id ?? null, isOwner: user?.role === 'owner',
    inviteBusy, inviteError, inviteNotice, handleInvite,
    revokeTarget, revokeBusy, revokeError, openRevoke, closeRevoke, confirmRevoke,
  }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the admin users provider')
  return context
}

export default PageContextProvider
