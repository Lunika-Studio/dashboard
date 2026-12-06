import { ArrowDown, ArrowUp, ImagePlus, Trash2 } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PHOTO_TYPES } from '@/services/product'
import type { ProductPhoto } from '@/types/product'
import { MAX_PHOTOS, usePageContext } from '../_context'

const PhotoItem = ({ photo, index, count }: { photo: ProductPhoto; index: number; count: number }) => {
  const { photoBusy, movePhoto, removePhoto, saveAlt } = usePageContext()
  return <li className="grid gap-3 rounded-lg border p-3">
    <div className="flex gap-3">
      <img className="size-20 shrink-0 rounded-md border object-cover" src={photo.url} alt={photo.alt} />
      <div className="min-w-0 flex-1">
        <Label className="mb-1 block text-sm" htmlFor={`alt-${photo.id}`}>Deskripsi foto {index === 0 && <span className="text-muted-foreground">(foto utama)</span>}</Label>
        <Input id={`alt-${photo.id}`} className="h-11" defaultValue={photo.alt} maxLength={200} placeholder="Apa yang terlihat di foto" onBlur={event => { if (event.target.value.trim() !== photo.alt) void saveAlt(photo.id, event.target.value) }} />
      </div>
    </div>
    <div className="flex justify-end gap-2">
      <Button className="size-11" size="icon" variant="outline" disabled={photoBusy || index === 0} onClick={() => void movePhoto(photo.id, -1)} aria-label={`Naikkan foto ${index + 1}`} title="Naikkan"><ArrowUp aria-hidden="true" /></Button>
      <Button className="size-11" size="icon" variant="outline" disabled={photoBusy || index === count - 1} onClick={() => void movePhoto(photo.id, 1)} aria-label={`Turunkan foto ${index + 1}`} title="Turunkan"><ArrowDown aria-hidden="true" /></Button>
      <Button className="size-11" size="icon" variant="destructive" disabled={photoBusy} onClick={() => void removePhoto(photo.id)} aria-label={`Hapus foto ${index + 1}`} title="Hapus"><Trash2 aria-hidden="true" /></Button>
    </div>
  </li>
}

const PhotoManager = () => {
  const { product, isNew, photoBusy, addPhotos } = usePageContext()
  const input = useRef<HTMLInputElement>(null)
  if (isNew || !product) return <section className="rounded-lg border bg-card p-5">
    <h2 className="font-bold">Foto</h2>
    <p className="mt-2 text-sm text-muted-foreground">Simpan produk dulu, lalu foto bisa ditambahkan di sini.</p>
  </section>
  const full = product.photos.length >= MAX_PHOTOS
  return <section className="grid gap-4 rounded-lg border bg-card p-5" aria-busy={photoBusy}>
    <div>
      <h2 className="font-bold">Foto</h2>
      <p className="mt-1 text-sm text-muted-foreground">Foto pertama jadi foto utama dan gambar saat dibagikan. WebP, PNG, atau JPEG, maksimal 20 MB per foto, {MAX_PHOTOS} foto.</p>
    </div>
    <input ref={input} className="sr-only" type="file" accept={PHOTO_TYPES.join(',')} multiple tabIndex={-1} aria-label="Pilih foto" onChange={event => { void addPhotos([...(event.target.files ?? [])]); event.target.value = '' }} />
    <Button className="h-11" variant="outline" disabled={photoBusy || full} onClick={() => input.current?.click()}><ImagePlus aria-hidden="true" />{photoBusy ? 'Memproses…' : full ? 'Foto sudah penuh' : 'Tambah foto'}</Button>
    {product.photos.length === 0
      ? <p className="text-sm text-muted-foreground">Belum ada foto. Tanpa foto, carousel “Foto asli” di toko kosong.</p>
      : <ul className="grid gap-3">{product.photos.map((photo, index) => <PhotoItem key={photo.id} photo={photo} index={index} count={product.photos.length} />)}</ul>}
  </section>
}

export default PhotoManager
