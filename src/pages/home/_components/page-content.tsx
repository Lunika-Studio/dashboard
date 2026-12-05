import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/url'
import { usePageContext } from '../_context'

const PageContent = () => {
  const { email, isOwner, busy, error, logout } = usePageContext()
  return <section className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8">
    <h2 className="mb-3 text-xl font-bold">Akses admin terverifikasi</h2>
    <p className="mb-3 wrap-anywhere text-muted-foreground">{email} · {isOwner ? 'Owner' : 'Admin'}</p>
    <p className="text-muted-foreground">Pengelolaan produk dan pesanan akan tersedia pada tahap berikutnya.</p>
    <Link className="mt-4 inline-block underline" to={ROUTES.ADMIN_USERS}>{isOwner ? 'Kelola tim admin' : 'Lihat tim admin'}</Link>
    {error && <p role="alert" className="mt-4 text-destructive">{error}</p>}
    <Button className="mt-6 h-12" variant="outline" disabled={busy} onClick={logout}>{busy ? 'Sedang keluar…' : 'Keluar'}</Button>
  </section>
}
export default PageContent
