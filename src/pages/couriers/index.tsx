import AdminPageHeader from '@/components/layout/admin-page-header'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageCouriers = () => {
  useTitle('Ekspedisi')
  return (
    <PageContextProvider>
      <AdminPageHeader title="Ekspedisi" description="Kurir yang ditawarkan ke pembeli saat checkout. Yang mati tidak dihitung ongkirnya." />
      <div className="mt-6"><PageContent /></div>
    </PageContextProvider>
  )
}
export default PageCouriers
