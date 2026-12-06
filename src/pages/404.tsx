import { Link } from 'react-router'
import PageLayout from '@/components/layout/page-layout'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/url'
import { useTitle } from '@/hooks/useTitle'

const Page404 = () => {
  useTitle('Halaman tidak ditemukan')
  return <PageLayout title="Halaman tidak ditemukan."><p className="mb-5 text-muted-foreground">Kembali ke halaman utama dashboard Lunika.</p><Button asChild className="h-12"><Link to={ROUTES.HOME}>Buka dashboard</Link></Button></PageLayout>
}
export default Page404
