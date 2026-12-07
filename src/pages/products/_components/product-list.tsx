import { ImageOff, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ROUTES } from '@/constants/url'
import type { Product } from '@/types/product'
import { formatCurrency } from '@/utils/number'
import { STATUS_BADGE } from '@/utils/status-badge'
import { usePageContext } from '../_context'

const statusText = (product: Product) => product.active ? 'Tayang' : 'Draf'

const ProductRow = ({ product }: { product: Product }) => {
  const { openDelete } = usePageContext()
  const photo = product.photos[0]
  return <TableRow>
    <TableCell className="max-w-64 min-w-28 px-3 py-3 font-medium break-words whitespace-normal sm:px-4">
      <span className="flex items-center gap-3">
        {photo
          ? <img className="size-10 shrink-0 rounded-md border object-cover" src={photo.url} alt="" loading="lazy" />
          : <span className="grid size-10 shrink-0 place-items-center rounded-md border bg-muted text-muted-foreground" aria-hidden="true"><ImageOff className="size-4" /></span>}
        <span>
          {product.name}
          <span className="block text-xs font-normal text-muted-foreground sm:hidden">{product.price === null ? 'Belum ada harga' : formatCurrency(product.price)} · {statusText(product)}</span>
        </span>
      </span>
    </TableCell>
    <TableCell className="hidden px-4 py-3 sm:table-cell">{product.categoryName ?? <span className="text-muted-foreground">Tanpa kategori</span>}</TableCell>
    <TableCell className="hidden px-4 py-3 whitespace-nowrap sm:table-cell">{product.price === null ? <span className="text-muted-foreground">Belum ada</span> : formatCurrency(product.price)}</TableCell>
    <TableCell className="hidden px-4 py-3 sm:table-cell"><Badge className={product.active ? STATUS_BADGE.active : STATUS_BADGE.inactive}>{statusText(product)}</Badge></TableCell>
    <TableCell className="px-3 py-3 text-right whitespace-nowrap sm:px-4">
      <div className="flex justify-end gap-2">
        <Button className="size-11" size="icon" variant="secondary" asChild><Link to={ROUTES.PRODUCT(product.id)} aria-label={`Ubah ${product.name}`} title="Ubah"><Pencil aria-hidden="true" /></Link></Button>
        <Button className="size-11" size="icon" variant="destructive" onClick={() => openDelete(product)} aria-label={`Hapus ${product.name}`} title="Hapus"><Trash2 aria-hidden="true" /></Button>
      </div>
    </TableCell>
  </TableRow>
}

const ProductList = () => {
  const { products, isLoading, error, refetch } = usePageContext()
  if (isLoading && products.length === 0) return <p className="p-5" role="status">Memuat produk…</p>
  if (error) return <div className="p-5">
    <p role="alert" className="wrap-anywhere text-destructive">{error}</p>
    <Button className="mt-4 h-11" variant="outline" onClick={() => void refetch()}>Coba lagi</Button>
  </div>
  if (products.length === 0) return <div className="p-5">
    <p className="text-muted-foreground">Belum ada produk. Tambahkan yang pertama; produk baru berstatus draf sampai lo tayangkan.</p>
    <Button className="mt-4 h-11" asChild><Link to={ROUTES.PRODUCT_NEW}>Tambah produk</Link></Button>
  </div>
  return <Table aria-label="Daftar produk">
    <TableHeader>
      <TableRow className="hover:bg-transparent">
        <TableHead className="px-3 sm:px-4">Produk</TableHead>
        <TableHead className="hidden px-4 sm:table-cell">Kategori</TableHead>
        <TableHead className="hidden px-4 sm:table-cell">Harga</TableHead>
        <TableHead className="hidden px-4 sm:table-cell">Status</TableHead>
        <TableHead className="px-3 text-right sm:px-4">Aksi</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>{products.map(product => <ProductRow key={product.id} product={product} />)}</TableBody>
  </Table>
}

export default ProductList
