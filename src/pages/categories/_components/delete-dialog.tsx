import { Button } from '@/components/ui/button'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { usePageContext } from '../_context'

const DeleteDialog = () => {
  const { deleteTarget, deleteBusy, closeDelete, confirmDelete } = usePageContext()
  const count = deleteTarget?.productCount ?? 0
  const effect = count > 0
    ? `${count} produk di kategori ini tidak ikut terhapus, tetapi jadi tanpa kategori.`
    : 'Belum ada produk di kategori ini.'
  return <AlertDialog open={Boolean(deleteTarget)} onOpenChange={open => { if (!open) closeDelete() }}>
    <AlertDialogContent>
      <AlertDialogTitle>Hapus kategori?</AlertDialogTitle>
      <AlertDialogDescription>Kategori “{deleteTarget?.name}” akan dihapus permanen. {effect}</AlertDialogDescription>
      <AlertDialogFooter>
        <AlertDialogCancel disabled={deleteBusy}>Batal</AlertDialogCancel>
        <Button className="h-11" variant="destructive" disabled={deleteBusy} onClick={() => void confirmDelete()}>
          {deleteBusy ? 'Menghapus…' : 'Hapus kategori'}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
}

export default DeleteDialog
