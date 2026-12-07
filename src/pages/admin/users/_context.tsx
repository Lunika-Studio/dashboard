import { createContext, useCallback, useContext, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAppContext } from '@/app-context'
import type { AdminUser } from '@/types/admin-user'
import { getAdminUsers, inviteAdminUser, resendAdminInvite, revokeAdminUser } from '@/services/admin-user'
import { errorMessage } from '@/utils/error'

interface AdminUsersContextValue {
  users: AdminUser[]
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
  currentUserId: string | null
  isOwner: boolean
  inviteOpen: boolean
  openInvite: () => void
  closeInvite: () => void
  inviteBusy: boolean
  handleInvite: (event: FormEvent<HTMLFormElement>) => Promise<void>
  revokeTarget: AdminUser | null
  revokeBusy: boolean
  openRevoke: (user: AdminUser) => void
  closeRevoke: () => void
  confirmRevoke: () => Promise<void>
  resendingId: string | null
  resendInvite: (user: AdminUser) => Promise<void>
}

const PageContext = createContext<AdminUsersContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { session, user } = useAppContext()
  const [users, setUsers] = useState<AdminUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [inviteOpen, setInviteOpen] = useState(false)
  const [inviteBusy, setInviteBusy] = useState(false)
  const [revokeTarget, setRevokeTarget] = useState<AdminUser | null>(null)
  const [revokeBusy, setRevokeBusy] = useState(false)
  const [resendingId, setResendingId] = useState<string | null>(null)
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

  const openInvite = useCallback(() => {
    setInviteOpen(true)
  }, [])
  const closeInvite = useCallback(() => {
    if (!inviteBusy) setInviteOpen(false)
  }, [inviteBusy])

  const handleInvite = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!token || inviteBusy) return
    const form = event.currentTarget
    const email = String(new FormData(form).get('email')).trim()
    setInviteBusy(true)
    try {
      const { data } = await inviteAdminUser(token, email)
      if (data.emailSent) toast.success(`Undangan terkirim ke ${data.user.email}. Akses aktif setelah dia membuka link di email dan mengatur password.`)
      else toast.success(`${data.user.email} sudah punya akun, jadi akses admin langsung aktif tanpa email.`)
      form.reset()
      setInviteOpen(false)
      await handleFetch()
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setInviteBusy(false)
    }
  }, [token, inviteBusy, handleFetch])

  const openRevoke = useCallback((target: AdminUser) => {
    setRevokeTarget(target)
  }, [])
  const closeRevoke = useCallback(() => {
    if (!revokeBusy) setRevokeTarget(null)
  }, [revokeBusy])

  const confirmRevoke = useCallback(async () => {
    if (!token || !revokeTarget) return
    setRevokeBusy(true)
    try {
      await revokeAdminUser(token, revokeTarget.id)
      toast.success(revokeTarget.status === 'invited' ? 'Undangan dibatalkan.' : 'Akses admin dicabut.')
      setRevokeTarget(null)
      await handleFetch()
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setRevokeBusy(false)
    }
  }, [token, revokeTarget, handleFetch])

  const resendInvite = useCallback(async (target: AdminUser) => {
    if (!token || resendingId) return
    setResendingId(target.id)
    try {
      await resendAdminInvite(token, target.id)
      toast.success(`Undangan dikirim ulang ke ${target.email ?? 'email tersebut'}.`)
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setResendingId(null)
    }
  }, [token, resendingId])

  return <PageContext.Provider value={{
    users, isLoading, error, refetch, currentUserId: user?.id ?? null, isOwner: user?.role === 'owner',
    inviteOpen, openInvite, closeInvite, inviteBusy, handleInvite,
    revokeTarget, revokeBusy, openRevoke, closeRevoke, confirmRevoke, resendingId, resendInvite,
  }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the admin users provider')
  return context
}

export default PageContextProvider
