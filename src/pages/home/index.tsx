import PageLayout from '@/components/layout/page-layout'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageHome = () => {
  useTitle('Dashboard')
  return <PageContextProvider><PageLayout title="Selamat datang di studio."><PageContent /></PageLayout></PageContextProvider>
}
export default PageHome
