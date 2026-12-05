import AdminPageHeader from '@/components/layout/admin-page-header'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageHome = () => {
  useTitle('Beranda')
  return (
    <PageContextProvider>
      <AdminPageHeader title="Beranda" description="Ruang kerja Lunika." />
      <div className="mt-6"><PageContent /></div>
    </PageContextProvider>
  )
}
export default PageHome
