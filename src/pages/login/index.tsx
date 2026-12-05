import { Navigate } from 'react-router'
import { useAppContext } from '@/app-context'
import PageLayout from '@/components/layout/page-layout'
import { ROUTES } from '@/constants/url'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageLogin = () => {
  useTitle('Masuk dashboard')
  const { session, isAuthLoading } = useAppContext()
  if (isAuthLoading) return <PageLayout title="Masuk ke studio."><p role="status">Memeriksa sesi…</p></PageLayout>
  if (session) return <Navigate to={ROUTES.HOME} replace />
  return <PageContextProvider><PageLayout title="Masuk ke studio."><PageContent /></PageLayout></PageContextProvider>
}

export default PageLogin
