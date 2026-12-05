import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import RequiredMark, { RequiredNote } from '@/components/molecules/required-mark'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { FILAMENT_MATERIALS } from '@/constants/filament'
import type { Filament } from '@/types/filament'
import { usePageContext } from '../_context'

const HEX = /^#[0-9a-f]{6}$/i

const FormFields = ({ filament }: { filament: Filament | null }) => {
  const { formBusy, closeForm, handleSubmit } = usePageContext()
  const [name, setName] = useState(filament?.name ?? '')
  const [colorHex, setColorHex] = useState(filament?.colorHex ?? '#f4f1ea')
  const [material, setMaterial] = useState(filament?.material ?? 'PLA')
  const [active, setActive] = useState(filament?.active ?? true)
  const validHex = HEX.test(colorHex)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validHex) return
    void handleSubmit({ name: name.trim(), colorHex: colorHex.toLowerCase(), material, active })
  }

  return <form className="grid gap-4" onSubmit={onSubmit}>
    <DialogTitle>{filament ? 'Ubah filament' : 'Tambah filament'}</DialogTitle>
    <DialogDescription>Nama warna dan kodenya tampil di pilihan warna dan pratinjau 3D di toko.</DialogDescription>
    <RequiredNote />
    <div>
      <Label className="mb-2 block" htmlFor="filament-name">Nama warna<RequiredMark /></Label>
      <Input className="h-12 text-base" id="filament-name" required maxLength={60} autoComplete="off" value={name} onChange={event => setName(event.target.value)} placeholder="Contoh: Biru muda" />
    </div>
    <div>
      <Label className="mb-2 block" htmlFor="filament-hex">Kode warna<RequiredMark /></Label>
      <div className="flex gap-3">
        <Input className="h-12 w-16 shrink-0 cursor-pointer p-1" type="color" aria-label="Pilih warna" value={validHex ? colorHex.toLowerCase() : '#000000'} onChange={event => setColorHex(event.target.value)} />
        <Input className="h-12 font-mono text-base" id="filament-hex" required maxLength={7} autoComplete="off" spellCheck={false} value={colorHex} onChange={event => setColorHex(event.target.value.trim())} aria-invalid={!validHex} aria-describedby="filament-hex-help" />
      </div>
      <p id="filament-hex-help" className={validHex ? 'mt-2 text-sm text-muted-foreground' : 'mt-2 text-sm text-destructive'}>{validHex ? 'Format #rrggbb, ambil dari warna filamen sebenarnya.' : 'Pakai format #rrggbb, contoh #f4f1ea.'}</p>
    </div>
    <div>
      <Label className="mb-2 block" htmlFor="filament-material">Jenis<RequiredMark /></Label>
      <Select value={material} onValueChange={setMaterial}>
        <SelectTrigger className="h-12 w-full text-base" id="filament-material" aria-required="true"><SelectValue /></SelectTrigger>
        <SelectContent>{FILAMENT_MATERIALS.map(item => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
      </Select>
    </div>
    <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
      <Label htmlFor="filament-active" className="grid gap-1">Aktif<span className="text-sm font-normal text-muted-foreground">Nonaktif = tidak jadi pilihan di toko.</span></Label>
      <Switch id="filament-active" checked={active} onCheckedChange={setActive} />
    </div>
    <DialogFooter>
      <Button className="h-11" type="button" variant="outline" disabled={formBusy} onClick={closeForm}>Batal</Button>
      <Button className="h-11" type="submit" disabled={formBusy || !validHex || name.trim() === ''}>{formBusy ? 'Menyimpan…' : 'Simpan'}</Button>
    </DialogFooter>
  </form>
}

const FormDialog = () => {
  const { formTarget, closeForm } = usePageContext()
  const filament = formTarget?.mode === 'edit' ? formTarget.filament : null
  return <Dialog open={Boolean(formTarget)} onOpenChange={open => { if (!open) closeForm() }}>
    <DialogContent>
      {formTarget && <FormFields key={filament?.id ?? 'new'} filament={filament} />}
    </DialogContent>
  </Dialog>
}

export default FormDialog
