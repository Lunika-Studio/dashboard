import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { Category } from '@/types/category'
import { usePageContext } from '../_context'

const CategoryRow = ({ category }: { category: Category }) => {
  const { openEdit, openDelete } = usePageContext()
  return <TableRow>
    <TableCell className="max-w-64 min-w-28 px-3 py-3 font-medium break-words whitespace-normal sm:px-4">
      {category.name}
      <span className="block text-xs font-normal text-muted-foreground break-all sm:hidden">{category.slug}</span>
    </TableCell>
    <TableCell className="hidden px-4 py-3 break-all sm:table-cell">{category.slug}</TableCell>
    <TableCell className="px-3 py-3 whitespace-nowrap sm:px-4">{category.productCount}</TableCell>
    <TableCell className="px-3 py-3 text-right whitespace-nowrap sm:px-4">
      <div className="flex justify-end gap-2">
        <Button className="size-11" size="icon" variant="secondary" onClick={() => openEdit(category)} aria-label={`Ubah ${category.name}`} title="Ubah"><Pencil aria-hidden="true" /></Button>
        <Button className="size-11" size="icon" variant="destructive" onClick={() => openDelete(category)} aria-label={`Hapus ${category.name}`} title="Hapus"><Trash2 aria-hidden="true" /></Button>
      </div>
    </TableCell>
  </TableRow>
}

const CategoryList = () => {
  const { categories, isLoading, error, refetch, openCreate } = usePageContext()
  if (isLoading && categories.length === 0) return <p className="p-5" role="status">Memuat kategori…</p>
  if (error) return <div className="p-5">
    <p role="alert" className="wrap-anywhere text-destructive">{error}</p>
    <Button className="mt-4 h-11" variant="outline" onClick={() => void refetch()}>Coba lagi</Button>
  </div>
  if (categories.length === 0) return <div className="p-5">
    <p className="text-muted-foreground">Belum ada kategori. Tambahkan yang pertama, lalu pakai saat membuat produk.</p>
    <Button className="mt-4 h-11" onClick={openCreate}>Tambah kategori</Button>
  </div>
  return <Table aria-label="Daftar kategori">
    <TableHeader>
      <TableRow className="hover:bg-transparent">
        <TableHead className="px-3 sm:px-4">Nama</TableHead>
        <TableHead className="hidden px-4 sm:table-cell">Slug</TableHead>
        <TableHead className="px-3 sm:px-4">Produk</TableHead>
        <TableHead className="px-3 text-right sm:px-4">Aksi</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>{categories.map(category => <CategoryRow key={category.id} category={category} />)}</TableBody>
  </Table>
}

export default CategoryList
