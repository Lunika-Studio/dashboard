import PageLayout from '@/components/layout/page-layout'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageSetPassword = () => {
  useTitle('Atur password')
  return <PageContextProvider><PageLayout title="Atur password."><PageContent /></PageLayout></PageContextProvider>
}
export default PageSetPassword
