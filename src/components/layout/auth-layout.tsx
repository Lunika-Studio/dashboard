import { useCallback, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppContext } from '@/app-context'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/url'
import { errorMessage } from '@/utils/error'
import PageLayout from './page-layout'

const AuthLayout = () => {
  const { session, user, isAuthLoading, authError, retryAccess, handleSignOut } = useAppContext()
  const location = useLocation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const logout = useCallback(async () => {
    setBusy(true)
    try { await handleSignOut() } catch (error) { setError(errorMessage(error)) }
    finally { setBusy(false) }
  }, [handleSignOut])

  if (isAuthLoading) return <PageLayout title="Memeriksa akses studio."><p role="status">Memeriksa sesi dan akses admin…</p></PageLayout>
  if (!session) return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname }} />
  if (!user) return <PageLayout title="Akses belum bisa diperiksa.">
    <section className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8">
      <p role="alert" className="text-muted-foreground">{error || authError || 'Akun ini belum memiliki akses dashboard.'}</p>
      <div className="mt-6 flex flex-wrap gap-3"><Button className="h-12" onClick={retryAccess}>Periksa akses lagi</Button><Button className="h-12" variant="outline" onClick={logout} disabled={busy}>Keluar</Button></div>
    </section>
  </PageLayout>
  return <Outlet />
}

export default AuthLayout
