import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import RequiredMark, { RequiredNote } from '@/components/molecules/required-mark'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { slugify } from '@/utils/slug'
import { usePageContext } from '../_context'

const NO_CATEGORY = 'none'
// Angka kosong berarti "belum diisi"; selain bilangan bulat positif dianggap tidak valid.
const toInt = (value: string) => value.trim() === '' ? null : Number(value)
const isInt = (value: number | null, min: number, max: number) => value === null || (Number.isInteger(value) && value >= min && value <= max)

const Field = ({ label, htmlFor, hint, error, required, children }: { label: string; htmlFor: string; hint?: string; error?: string; required?: boolean; children: React.ReactNode }) => <div>
  <Label className="mb-2 block" htmlFor={htmlFor}>{label}{required && <RequiredMark />}</Label>
  {children}
  {error ? <p className="mt-2 text-sm text-destructive" role="alert">{error}</p> : hint && <p className="mt-2 text-sm text-muted-foreground">{hint}</p>}
</div>

const ToggleRow = ({ id, label, hint, checked, onChange }: { id: string; label: string; hint: string; checked: boolean; onChange: (value: boolean) => void }) => <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
  <Label htmlFor={id} className="grid gap-1">{label}<span className="text-sm font-normal text-muted-foreground">{hint}</span></Label>
  <Switch id={id} checked={checked} onCheckedChange={onChange} />
</div>

const ProductForm = () => {
  const { product, categories, saving, save } = usePageContext()
  const [name, setName] = useState(product?.name ?? '')
  const [categoryId, setCategoryId] = useState(product?.categoryId ?? NO_CATEGORY)
  const [seoTitle, setSeoTitle] = useState(product?.seoTitle ?? '')
  const [description, setDescription] = useState(product?.description ?? '')
  const [material, setMaterial] = useState(product?.material ?? '')
  const [dimensions, setDimensions] = useState(product?.dimensions ?? '')
  const [productionDays, setProductionDays] = useState(String(product?.productionDays ?? 3))
  const [price, setPrice] = useState(product?.price === null || product?.price === undefined ? '' : String(product.price))
  const [weightGram, setWeightGram] = useState(product?.weightGram === null || product?.weightGram === undefined ? '' : String(product.weightGram))
  const [trackStock, setTrackStock] = useState(product?.trackStock ?? false)
  const [hasCustomization, setHasCustomization] = useState(product?.hasCustomization ?? false)
  const [perChar, setPerChar] = useState(String(product?.customization?.pricePerExtraCharacter ?? ''))
  const [active, setActive] = useState(product?.active ?? false)
  const [featured, setFeatured] = useState(product?.featured ?? false)

  const priceValue = toInt(price)
  const weightValue = toInt(weightGram)
  const daysValue = toInt(productionDays)
  const perCharValue = toInt(perChar)
  const errors = {
    price: isInt(priceValue, 1, 100000000) ? '' : 'Harga berupa bilangan bulat rupiah, minimal 1.',
    weight: isInt(weightValue, 1, 100000) ? '' : 'Berat berupa bilangan bulat gram, 1–100.000.',
    days: daysValue !== null && isInt(daysValue, 0, 365) ? '' : 'Isi 0–365 hari.',
    perChar: !hasCustomization || (perCharValue !== null && isInt(perCharValue, 0, 100000000)) ? '' : 'Isi bilangan bulat rupiah, 0 atau lebih.',
    live: active && priceValue === null ? 'Isi harga dulu sebelum menayangkan produk.' : '',
  }
  const valid = name.trim() !== '' && Object.values(errors).every(message => message === '')

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!valid) return
    void save({
      name: name.trim(), categoryId: categoryId === NO_CATEGORY ? null : categoryId, seoTitle: seoTitle.trim(), description: description.trim(),
      material: material.trim(), dimensions: dimensions.trim(), productionDays: daysValue ?? 3, price: priceValue, weightGram: weightValue,
      trackStock, hasCustomization, customization: hasCustomization ? { pricePerExtraCharacter: perCharValue ?? 0 } : null, active, featured,
    })
  }

  return <form className="grid gap-5 rounded-lg border bg-card p-5" onSubmit={onSubmit}>
    <RequiredNote />
    <Field label="Nama produk" htmlFor="product-name" required>
      <Input className="h-12 text-base" id="product-name" required maxLength={150} autoComplete="off" value={name} onChange={event => setName(event.target.value)} />
    </Field>
    <Field label="Slug" htmlFor="product-slug" hint={product ? 'Alamat halaman produk. Tidak berubah saat nama diganti.' : 'Alamat halaman produk, terisi otomatis dari nama.'}>
      <Input className="h-12 bg-muted text-base" id="product-slug" readOnly tabIndex={-1} value={product ? product.slug : slugify(name)} placeholder="terisi otomatis dari nama" />
    </Field>
    <Field label="Kategori" htmlFor="product-category">
      <Select value={categoryId} onValueChange={setCategoryId}>
        <SelectTrigger className="h-12 w-full text-base" id="product-category"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value={NO_CATEGORY}>Tanpa kategori</SelectItem>
          {categories.map(category => <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>)}
        </SelectContent>
      </Select>
    </Field>
    <Field label="Judul SEO" htmlFor="product-seo" hint="Judul di tab browser dan hasil pencarian. Kosong = pakai nama produk.">
      <Input className="h-12 text-base" id="product-seo" maxLength={150} autoComplete="off" value={seoTitle} onChange={event => setSeoTitle(event.target.value)} />
    </Field>
    <Field label="Deskripsi" htmlFor="product-description" hint="Tampil di halaman produk dan hasil pencarian.">
      <Textarea className="min-h-28 text-base" id="product-description" maxLength={5000} value={description} onChange={event => setDescription(event.target.value)} />
    </Field>
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Harga (Rp)" htmlFor="product-price" error={errors.price} hint="Satu harga untuk semua varian. Produk kustom: harga untuk karakter pertama. Wajib diisi sebelum produk ditayangkan.">
        <Input className="h-12 text-base" id="product-price" inputMode="numeric" autoComplete="off" value={price} onChange={event => setPrice(event.target.value)} aria-invalid={Boolean(errors.price)} placeholder="20000" />
      </Field>
      <Field label="Berat (gram)" htmlFor="product-weight" error={errors.weight} hint="Dipakai untuk hitung ongkir.">
        <Input className="h-12 text-base" id="product-weight" inputMode="numeric" autoComplete="off" value={weightGram} onChange={event => setWeightGram(event.target.value)} aria-invalid={Boolean(errors.weight)} />
      </Field>
      <Field label="Bahan" htmlFor="product-material">
        <Input className="h-12 text-base" id="product-material" maxLength={100} autoComplete="off" value={material} onChange={event => setMaterial(event.target.value)} placeholder="PLA" />
      </Field>
      <Field label="Ukuran" htmlFor="product-dimensions">
        <Input className="h-12 text-base" id="product-dimensions" maxLength={100} autoComplete="off" value={dimensions} onChange={event => setDimensions(event.target.value)} />
      </Field>
      <Field label="Lama produksi (hari)" htmlFor="product-days" error={errors.days} required>
        <Input className="h-12 text-base" id="product-days" required inputMode="numeric" autoComplete="off" value={productionDays} onChange={event => setProductionDays(event.target.value)} aria-invalid={Boolean(errors.days)} />
      </Field>
    </div>
    <ToggleRow id="product-customization" label="Bisa dikustomisasi" hint="Pembeli mengatur sendiri (mis. nama dan warna). Butuh pratinjau khusus di toko; tanpa itu tampil foto biasa." checked={hasCustomization} onChange={setHasCustomization} />
    {hasCustomization && <Field label="Tambahan harga per karakter (Rp)" htmlFor="product-per-char" error={errors.perChar} hint="Dikenakan mulai karakter kedua." required>
      <Input className="h-12 text-base" id="product-per-char" required inputMode="numeric" autoComplete="off" value={perChar} onChange={event => setPerChar(event.target.value)} aria-invalid={Boolean(errors.perChar)} placeholder="5000" />
    </Field>}
    <ToggleRow id="product-stock" label="Lacak stok" hint="Mati = selalu tersedia (dibuat sesuai pesanan). Hidup = stok varian yang dihitung; pengaturan varian menyusul." checked={trackStock} onChange={setTrackStock} />
    <ToggleRow id="product-featured" label="Unggulan" hint="Muncul lebih dulu di katalog." checked={featured} onChange={setFeatured} />
    <div>
      <ToggleRow id="product-active" label="Tayang di toko" hint="Mati = draf, tidak terlihat pelanggan." checked={active} onChange={setActive} />
      {errors.live && <p className="mt-2 text-sm text-destructive" role="alert">{errors.live}</p>}
    </div>
    <div className="flex justify-end">
      <Button className="h-11" type="submit" disabled={saving || !valid}>{saving ? 'Menyimpan…' : 'Simpan'}</Button>
    </div>
  </form>
}

export default ProductForm
