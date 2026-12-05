import { Navigate } from 'react-router'
import { useAppContext } from '@/app-context'
import PageLayout from '@/components/layout/page-layout'
import { ROUTES } from '@/constants/url'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'

const PageForgotPassword = () => {
  useTitle('Lupa password')
  const { session, isAuthLoading } = useAppContext()
  if (isAuthLoading) return <PageLayout title="Lupa password."><p role="status">Memeriksa sesi…</p></PageLayout>
  if (session) return <Navigate to={ROUTES.HOME} replace />
  return <PageContextProvider><PageLayout title="Lupa password."><PageContent /></PageLayout></PageContextProvider>
}

export default PageForgotPassword
