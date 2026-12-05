import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { usePageContext } from '../_context'

const InviteForm = () => {
  const { inviteBusy, inviteError, inviteNotice, handleInvite } = usePageContext()
  return <form className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8" onSubmit={handleInvite}>
    <h2 className="mb-2 text-xl font-bold">Undang admin</h2>
    <p className="text-muted-foreground">Supabase mengirim link ke email ini. Admin baru mengatur password sendiri, jadi kamu tidak perlu tahu passwordnya.</p>
    <Label className="mt-5 mb-2 block" htmlFor="invite-email">Email</Label>
    <Input className="h-12 text-base" id="invite-email" name="email" type="email" required autoComplete="off" maxLength={254} aria-describedby={inviteError ? 'invite-error' : undefined} aria-invalid={Boolean(inviteError)} />
    <Button className="mt-6 h-12 px-5" type="submit" disabled={inviteBusy}>{inviteBusy ? 'Mengirim undangan…' : 'Kirim undangan'}</Button>
    {inviteError && <p id="invite-error" role="alert" className="mt-4 wrap-anywhere text-destructive">{inviteError}</p>}
    {inviteNotice && <p role="status" className="mt-4 wrap-anywhere">{inviteNotice}</p>}
  </form>
}

export default InviteForm
