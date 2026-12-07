import { Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { Filament } from '@/types/filament'
import { STATUS_BADGE } from '@/utils/status-badge'
import { usePageContext } from '../_context'

const FilamentRow = ({ filament }: { filament: Filament }) => {
  const { openEdit, openDelete } = usePageContext()
  return <TableRow>
    <TableCell className="max-w-64 min-w-28 px-3 py-3 font-medium break-words whitespace-normal sm:px-4">
      <span className="flex items-center gap-3">
        <span className="size-6 shrink-0 rounded-full border border-black/15" style={{ backgroundColor: filament.colorHex }} aria-hidden="true" />
        <span>
          {filament.name}
          <span className="block text-xs font-normal text-muted-foreground sm:hidden">{filament.material} · {filament.colorHex}</span>
        </span>
      </span>
    </TableCell>
    <TableCell className="hidden px-4 py-3 sm:table-cell">{filament.material}</TableCell>
    <TableCell className="hidden px-4 py-3 font-mono text-sm sm:table-cell">{filament.colorHex}</TableCell>
    <TableCell className="px-3 py-3 whitespace-nowrap sm:px-4"><Badge className={filament.active ? STATUS_BADGE.active : STATUS_BADGE.inactive}>{filament.active ? 'Aktif' : 'Nonaktif'}</Badge></TableCell>
    <TableCell className="px-3 py-3 text-right whitespace-nowrap sm:px-4">
      <div className="flex justify-end gap-2">
        <Button className="size-11" size="icon" variant="secondary" onClick={() => openEdit(filament)} aria-label={`Ubah ${filament.name} ${filament.material}`} title="Ubah"><Pencil aria-hidden="true" /></Button>
        <Button className="size-11" size="icon" variant="destructive" onClick={() => openDelete(filament)} aria-label={`Hapus ${filament.name} ${filament.material}`} title="Hapus"><Trash2 aria-hidden="true" /></Button>
      </div>
    </TableCell>
  </TableRow>
}

const FilamentList = () => {
  const { filaments, isLoading, error, refetch, openCreate } = usePageContext()
  if (isLoading && filaments.length === 0) return <p className="p-5" role="status">Memuat filament…</p>
  if (error) return <div className="p-5">
    <p role="alert" className="wrap-anywhere text-destructive">{error}</p>
    <Button className="mt-4 h-11" variant="outline" onClick={() => void refetch()}>Coba lagi</Button>
  </div>
  if (filaments.length === 0) return <div className="p-5">
    <p className="text-muted-foreground">Belum ada filament. Tambahkan yang pertama; tanpa filament aktif, pilihan warna di toko tidak tampil.</p>
    <Button className="mt-4 h-11" onClick={openCreate}>Tambah filament</Button>
  </div>
  return <Table aria-label="Daftar filament">
    <TableHeader>
      <TableRow className="hover:bg-transparent">
        <TableHead className="px-3 sm:px-4">Warna</TableHead>
        <TableHead className="hidden px-4 sm:table-cell">Jenis</TableHead>
        <TableHead className="hidden px-4 sm:table-cell">Kode</TableHead>
        <TableHead className="px-3 sm:px-4">Status</TableHead>
        <TableHead className="px-3 text-right sm:px-4">Aksi</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>{filaments.map(filament => <FilamentRow key={filament.id} filament={filament} />)}</TableBody>
  </Table>
}

export default FilamentList
