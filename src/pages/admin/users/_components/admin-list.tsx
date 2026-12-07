import { MailX, Send, UserMinus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { AdminUser } from '@/types/admin-user'
import { STATUS_BADGE } from '@/utils/status-badge'
import { usePageContext } from '../_context'

const dateFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' })

const roleLabel = (user: AdminUser) => {
  if (user.role === 'owner') return 'Owner'
  return 'Admin'
}

const statusLabel = (user: AdminUser) => {
  if (user.status === 'invited') return 'Diundang'
  return 'Aktif'
}

const lastSignInLabel = (user: AdminUser) => {
  if (user.status === 'invited') return '-'
  if (!user.lastSignInAt) return 'Belum pernah masuk'
  return dateFormat.format(new Date(user.lastSignInAt))
}

const AdminRow = ({ user }: { user: AdminUser }) => {
  const { currentUserId, isOwner, openRevoke, resendingId, resendInvite } = usePageContext()
  const isSelf = user.id === currentUserId
  const canRevoke = isOwner && !isSelf
  const isInvited = user.status === 'invited'
  const revokeLabel = isInvited ? 'Batalkan undangan' : 'Cabut akses'
  return <TableRow>
    <TableCell className="max-w-64 min-w-28 px-3 py-3 sm:px-4 font-medium break-words whitespace-normal">
      {user.email ?? 'Email tidak tersedia'}{isSelf && <span className="font-normal text-muted-foreground"> (kamu)</span>}
      <span className="block text-xs font-normal text-muted-foreground sm:hidden">{roleLabel(user)}</span>
    </TableCell>
    <TableCell className="hidden px-3 py-3 sm:px-4 sm:table-cell">{roleLabel(user)}</TableCell>
    <TableCell className="px-3 py-3 sm:px-4"><Badge className={isInvited ? STATUS_BADGE.pending : STATUS_BADGE.active}>{statusLabel(user)}</Badge></TableCell>
    <TableCell className="hidden px-3 py-3 sm:px-4 whitespace-nowrap md:table-cell">{lastSignInLabel(user)}</TableCell>
    {isOwner && <TableCell className="px-3 py-3 sm:px-4 text-right whitespace-nowrap">
      {isInvited && <Button className="mr-2 size-11" size="icon" variant="outline" disabled={resendingId !== null} onClick={() => void resendInvite(user)} aria-label={`Kirim ulang undangan ${user.email ?? ''}`.trim()} title="Kirim ulang undangan">
        <Send aria-hidden="true" />
      </Button>}
      {canRevoke && <Button className="size-11" size="icon" variant="destructive" onClick={() => openRevoke(user)} aria-label={`${revokeLabel} ${user.email ?? ''}`.trim()} title={revokeLabel}>
        {isInvited ? <MailX aria-hidden="true" /> : <UserMinus aria-hidden="true" />}
      </Button>}
    </TableCell>}
  </TableRow>
}

const AdminList = () => {
  const { users, isLoading, error, refetch, isOwner } = usePageContext()
  if (isLoading && users.length === 0) return <p className="p-5" role="status">Memuat daftar admin…</p>
  if (error) return <div className="p-5">
    <p role="alert" className="wrap-anywhere text-destructive">{error}</p>
    <Button className="mt-4 h-11" variant="outline" onClick={() => void refetch()}>Coba lagi</Button>
  </div>
  if (users.length === 0) return <p className="p-5 text-muted-foreground">Belum ada admin yang terdaftar.</p>
  return <Table aria-label="Daftar admin">
    <TableHeader>
      <TableRow className="hover:bg-transparent">
        <TableHead className="px-3 sm:px-4">Email</TableHead>
        <TableHead className="hidden px-3 sm:px-4 sm:table-cell">Peran</TableHead>
        <TableHead className="px-3 sm:px-4">Status</TableHead>
        <TableHead className="hidden px-3 sm:px-4 md:table-cell">Terakhir masuk</TableHead>
        {isOwner && <TableHead className="px-3 sm:px-4 text-right">Aksi</TableHead>}
      </TableRow>
    </TableHeader>
    <TableBody>{users.map(user => <AdminRow key={user.id} user={user} />)}</TableBody>
  </Table>
}

export default AdminList
