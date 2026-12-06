import { Button } from '@/components/ui/button'
import RequiredMark, { RequiredNote } from '@/components/molecules/required-mark'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { usePageContext } from '../_context'

const InviteDialog = () => {
  const { inviteOpen, inviteBusy, handleInvite, closeInvite } = usePageContext()
  return <Dialog open={inviteOpen} onOpenChange={open => { if (!open) closeInvite() }}>
    <DialogContent>
      <form className="grid gap-4" onSubmit={handleInvite}>
        <DialogTitle>Tambah admin</DialogTitle>
        <DialogDescription>Supabase mengirim link ke email ini. Admin baru mengatur password sendiri, jadi kamu tidak perlu tahu passwordnya.</DialogDescription>
        <div>
          <Label className="mb-2 block" htmlFor="invite-email">Email<RequiredMark /></Label>
          <Input className="h-12 text-base" id="invite-email" name="email" type="email" required autoComplete="off" maxLength={254} />
        </div>
        <DialogFooter>
          <Button className="h-11" type="button" variant="outline" disabled={inviteBusy} onClick={closeInvite}>Batal</Button>
          <Button className="h-11" type="submit" disabled={inviteBusy}>{inviteBusy ? 'Mengirim undangan…' : 'Kirim undangan'}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
}

export default InviteDialog
