import { Plus } from 'lucide-react'
import AdminPageHeader from '@/components/layout/admin-page-header'
import { Button } from '@/components/ui/button'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider, { usePageContext } from './_context'
import PageContent from './_components/page-content'

const CreateButton = () => {
  const { openCreate } = usePageContext()
  return <Button className="h-11" onClick={openCreate}><Plus aria-hidden="true" />Tambah kategori</Button>
}

const PageCategories = () => {
  useTitle('Kategori')
  return (
    <PageContextProvider>
      <AdminPageHeader title="Kategori" description="Kelompokkan produk supaya mudah dicari pelanggan." actions={<CreateButton />} />
      <div className="mt-6"><PageContent /></div>
    </PageContextProvider>
  )
}
export default PageCategories
