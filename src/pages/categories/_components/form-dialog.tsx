import { useState } from 'react'
import { Button } from '@/components/ui/button'
import RequiredMark, { RequiredNote } from '@/components/molecules/required-mark'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { slugify } from '@/utils/slug'
import { usePageContext } from '../_context'

interface FormFieldsProps { mode: 'create' | 'edit'; initialName: string; initialSlug: string }

const FormFields = ({ mode, initialName, initialSlug }: FormFieldsProps) => {
  const { formBusy, closeForm, handleSubmit } = usePageContext()
  const [name, setName] = useState(initialName)
  const isCreate = mode === 'create'
  const slug = isCreate ? slugify(name) : initialSlug
  return <form className="grid gap-4" onSubmit={handleSubmit}>
    <DialogTitle>{isCreate ? 'Tambah kategori' : 'Ubah kategori'}</DialogTitle>
    <DialogDescription>{isCreate ? 'Slug dipakai di alamat halaman dan terisi otomatis dari nama.' : 'Mengubah nama tidak mengubah slug, supaya alamat lama tetap berlaku.'}</DialogDescription>
    <div>
      <Label className="mb-2 block" htmlFor="category-name">Nama<RequiredMark /></Label>
      <Input className="h-12 text-base" id="category-name" name="name" required maxLength={100} autoComplete="off" value={name} onChange={event => setName(event.target.value)} />
    </div>
    <div>
      <Label className="mb-2 block" htmlFor="category-slug">Slug</Label>
      <Input className="h-12 bg-muted text-base" id="category-slug" readOnly tabIndex={-1} value={slug} placeholder="terisi otomatis dari nama" />
    </div>
    <DialogFooter>
      <Button className="h-11" type="button" variant="outline" disabled={formBusy} onClick={closeForm}>Batal</Button>
      <Button className="h-11" type="submit" disabled={formBusy}>{formBusy ? 'Menyimpan…' : 'Simpan'}</Button>
    </DialogFooter>
  </form>
}

const FormDialog = () => {
  const { formTarget, closeForm } = usePageContext()
  const category = formTarget?.mode === 'edit' ? formTarget.category : null
  return <Dialog open={Boolean(formTarget)} onOpenChange={open => { if (!open) closeForm() }}>
    <DialogContent>
      {formTarget && <FormFields key={category?.id ?? 'new'} mode={formTarget.mode} initialName={category?.name ?? ''} initialSlug={category?.slug ?? ''} />}
    </DialogContent>
  </Dialog>
}

export default FormDialog
