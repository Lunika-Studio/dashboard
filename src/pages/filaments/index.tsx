import { Plus } from 'lucide-react'
import AdminPageHeader from '@/components/layout/admin-page-header'
import { Button } from '@/components/ui/button'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider, { usePageContext } from './_context'
import PageContent from './_components/page-content'

const CreateButton = () => {
  const { openCreate } = usePageContext()
  return <Button className="h-11" onClick={openCreate}><Plus aria-hidden="true" />Tambah filament</Button>
}

const PageFilaments = () => {
  useTitle('Filament')
  return (
    <PageContextProvider>
      <AdminPageHeader title="Filament" description="Warna dan jenis filament yang tersedia. Yang aktif jadi pilihan warna di toko." actions={<CreateButton />} />
      <div className="mt-6"><PageContent /></div>
    </PageContextProvider>
  )
}
export default PageFilaments
