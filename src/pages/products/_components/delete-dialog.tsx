import { Button } from '@/components/ui/button'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { usePageContext } from '../_context'

const DeleteDialog = () => {
  const { deleteTarget, deleteBusy, closeDelete, confirmDelete } = usePageContext()
  return <AlertDialog open={Boolean(deleteTarget)} onOpenChange={open => { if (!open) closeDelete() }}>
    <AlertDialogContent>
      <AlertDialogTitle>Hapus produk?</AlertDialogTitle>
      <AlertDialogDescription>Produk “{deleteTarget?.name}” beserta foto dan variannya akan dihapus permanen dan hilang dari toko. Pesanan yang sudah masuk tidak berubah. Untuk menyembunyikan sementara, jadikan draf saja.</AlertDialogDescription>
      <AlertDialogFooter>
        <AlertDialogCancel disabled={deleteBusy}>Batal</AlertDialogCancel>
        <Button className="h-11" variant="destructive" disabled={deleteBusy} onClick={() => void confirmDelete()}>
          {deleteBusy ? 'Menghapus…' : 'Hapus produk'}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
}

export default DeleteDialog
