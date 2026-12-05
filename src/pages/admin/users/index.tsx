import AdminPageHeader from '@/components/layout/admin-page-header'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageAdminUsers = () => {
  useTitle('Tim admin')
  return (
    <PageContextProvider>
      <AdminPageHeader title="Tim admin" description="Undang dan kelola akses admin Lunika." />
      <div className="mt-6"><PageContent /></div>
    </PageContextProvider>
  )
}
export default PageAdminUsers
