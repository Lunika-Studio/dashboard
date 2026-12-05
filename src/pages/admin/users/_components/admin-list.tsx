import { Button } from '@/components/ui/button'
import type { AdminUser } from '@/types/admin-user'
import { usePageContext } from '../_context'

const dateFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' })

const roleLabel = (user: AdminUser) => {
  if (user.role === 'owner') return 'Owner'
  return 'Admin'
}

const activityLabel = (user: AdminUser) => {
  if (user.status === 'invited') return 'Menunggu undangan diterima'
  if (!user.lastSignInAt) return 'Belum pernah masuk'
  return `Terakhir masuk ${dateFormat.format(new Date(user.lastSignInAt))}`
}

const AdminRow = ({ user }: { user: AdminUser }) => {
  const { currentUserId, isOwner, openRevoke } = usePageContext()
  const isSelf = user.id === currentUserId
  return <li className="flex flex-wrap items-center justify-between gap-3 border-t py-4 first:border-t-0">
    <div className="min-w-0">
      <p className="font-medium wrap-anywhere">{user.email ?? 'Email tidak tersedia'}{isSelf && <span className="text-muted-foreground"> (kamu)</span>}</p>
      <p className="text-sm text-muted-foreground">{roleLabel(user)} · {activityLabel(user)}</p>
    </div>
    {isOwner && !isSelf && <Button className="h-11" variant="outline" onClick={() => openRevoke(user)}>
      {user.status === 'invited' ? 'Batalkan undangan' : 'Cabut akses'}
    </Button>}
  </li>
}

const AdminList = () => {
  const { users, isLoading, error, refetch } = usePageContext()
  if (isLoading) return <p role="status">Memuat daftar admin…</p>
  if (error) return <div>
    <p role="alert" className="wrap-anywhere text-destructive">{error}</p>
    <Button className="mt-4 h-11" variant="outline" onClick={() => void refetch()}>Coba lagi</Button>
  </div>
  if (users.length === 0) return <p className="text-muted-foreground">Belum ada admin yang terdaftar.</p>
  return <ul aria-label="Daftar admin">{users.map(user => <AdminRow key={user.id} user={user} />)}</ul>
}

export default AdminList
