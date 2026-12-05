import PageLayout from '@/components/layout/page-layout'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageAdminUsers = () => {
  useTitle('Tim admin')
  return <PageContextProvider><PageLayout title="Tim admin."><PageContent /></PageLayout></PageContextProvider>
}
export default PageAdminUsers
