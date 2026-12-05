import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import AdminPageHeader from '@/components/layout/admin-page-header'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/url'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider, { usePageContext } from './_context'
import PageContent from './_components/page-content'

const Header = () => {
  const { product, isNew } = usePageContext()
  const title = isNew ? 'Tambah produk' : product?.name ?? 'Ubah produk'
  useTitle(title)
  return <AdminPageHeader title={title} description={isNew ? 'Produk baru berstatus draf. Foto bisa ditambahkan setelah produk disimpan.' : 'Perubahan tampil di toko setelah disimpan.'}
    actions={<Button className="h-11" variant="outline" asChild><Link to={ROUTES.PRODUCTS}><ArrowLeft aria-hidden="true" />Kembali</Link></Button>} />
}

const PageProductForm = () => (
  <PageContextProvider>
    <Header />
    <div className="mt-6"><PageContent /></div>
  </PageContextProvider>
)
export default PageProductForm
