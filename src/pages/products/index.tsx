import { Plus } from 'lucide-react'
import { Link } from 'react-router'
import AdminPageHeader from '@/components/layout/admin-page-header'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/url'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageProducts = () => {
  useTitle('Produk')
  return (
    <PageContextProvider>
      <AdminPageHeader title="Produk" description="Produk yang dijual di toko. Draf tidak tampil sampai ditayangkan." actions={<Button className="h-11" asChild><Link to={ROUTES.PRODUCT_NEW}><Plus aria-hidden="true" />Tambah produk</Link></Button>} />
      <div className="mt-6"><PageContent /></div>
    </PageContextProvider>
  )
}
export default PageProducts
