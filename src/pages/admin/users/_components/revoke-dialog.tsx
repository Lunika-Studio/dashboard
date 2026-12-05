import { Button } from '@/components/ui/button'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { usePageContext } from '../_context'

const RevokeDialog = () => {
  const { revokeTarget, revokeBusy, revokeError, closeRevoke, confirmRevoke } = usePageContext()
  const isInvite = revokeTarget?.status === 'invited'
  const actionLabel = isInvite ? 'Batalkan undangan' : 'Cabut akses'
  return <AlertDialog open={Boolean(revokeTarget)} onOpenChange={open => { if (!open) closeRevoke() }}>
    <AlertDialogContent>
      <AlertDialogTitle>{isInvite ? 'Batalkan undangan?' : 'Cabut akses admin?'}</AlertDialogTitle>
      <AlertDialogDescription>
        {isInvite
          ? `Link undangan untuk ${revokeTarget?.email} tidak bisa dipakai lagi. Kamu bisa mengundangnya ulang nanti.`
          : `${revokeTarget?.email} tidak bisa membuka dashboard lagi mulai permintaan berikutnya. Akunnya tetap ada, jadi kamu bisa memberi akses lagi nanti.`}
      </AlertDialogDescription>
      {revokeError && <p role="alert" className="wrap-anywhere text-destructive">{revokeError}</p>}
      <AlertDialogFooter>
        <AlertDialogCancel disabled={revokeBusy}>Batal</AlertDialogCancel>
        <Button className="h-11" variant="destructive" disabled={revokeBusy} onClick={() => void confirmRevoke()}>
          {revokeBusy ? 'Memproses…' : actionLabel}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
}

export default RevokeDialog
