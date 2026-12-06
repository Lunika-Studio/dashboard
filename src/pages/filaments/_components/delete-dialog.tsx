import { Button } from '@/components/ui/button'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { usePageContext } from '../_context'

const DeleteDialog = () => {
  const { deleteTarget, deleteBusy, closeDelete, confirmDelete } = usePageContext()
  return <AlertDialog open={Boolean(deleteTarget)} onOpenChange={open => { if (!open) closeDelete() }}>
    <AlertDialogContent>
      <AlertDialogTitle>Hapus filament?</AlertDialogTitle>
      <AlertDialogDescription>Filament “{deleteTarget?.name}” ({deleteTarget?.material}) akan dihapus permanen dan tidak lagi jadi pilihan di toko. Pesanan yang sudah masuk tidak berubah. Untuk menyembunyikan sementara, nonaktifkan saja.</AlertDialogDescription>
      <AlertDialogFooter>
        <AlertDialogCancel disabled={deleteBusy}>Batal</AlertDialogCancel>
        <Button className="h-11" variant="destructive" disabled={deleteBusy} onClick={() => void confirmDelete()}>
          {deleteBusy ? 'Menghapus…' : 'Hapus filament'}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
}

export default DeleteDialog
