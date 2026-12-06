import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { usePageContext } from '../_context'

const PageContent = () => {
  const { couriers, isLoading, error, refetch, busyCode, setActive } = usePageContext()
  if (isLoading && couriers.length === 0) return <p className="p-5" role="status">Memuat ekspedisi…</p>
  if (error) return <div className="rounded-lg border bg-card p-5">
    <p role="alert" className="wrap-anywhere text-destructive">{error}</p>
    <Button className="mt-4 h-11" variant="outline" onClick={() => void refetch()}>Coba lagi</Button>
  </div>
  const activeCount = couriers.filter(courier => courier.active).length
  return <div className="grid gap-4">
    <p className="text-sm text-muted-foreground">{activeCount} dari {couriers.length} ekspedisi aktif. Perubahan berlaku untuk perhitungan ongkir berikutnya; tarif yang sudah tersimpan untuk kombinasi lain tidak ikut berubah. Layanan kargo dan dokumen disaring otomatis.</p>
    {activeCount === 0 && <p role="alert" className="rounded-lg border border-destructive/40 bg-card p-3 text-sm text-destructive">Belum ada ekspedisi aktif, jadi pembeli tidak bisa melihat ongkir. Aktifkan minimal satu.</p>}
    <section className="rounded-lg border bg-card">
      <Table aria-label="Daftar ekspedisi">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="px-3 sm:px-4">Ekspedisi</TableHead>
            <TableHead className="px-3 text-right sm:px-4">Aktif</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>{couriers.map(courier => <TableRow key={courier.code}>
          <TableCell className="px-3 py-3 font-medium sm:px-4">{courier.name}<span className="block font-mono text-xs font-normal text-muted-foreground">{courier.code}</span></TableCell>
          <TableCell className="px-3 py-3 text-right sm:px-4">
            <Switch checked={courier.active} disabled={busyCode !== null} onCheckedChange={checked => void setActive(courier, checked)} aria-label={`${courier.active ? 'Matikan' : 'Aktifkan'} ${courier.name}`} />
          </TableCell>
        </TableRow>)}</TableBody>
      </Table>
    </section>
  </div>
}

export default PageContent
