import {Link} from 'react-router'
import AdminPageHeader from '@/components/layout/admin-page-header'
import {Button} from '@/components/ui/button'
import {useTitle} from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'
const PageOrderDetail=()=>{useTitle('Detail pesanan');return <PageContextProvider><AdminPageHeader title="Detail pesanan" actions={<Button asChild><Link to="/pesanan">Daftar pesanan</Link></Button>}/><div className="mt-6"><PageContent/></div></PageContextProvider>}
export default PageOrderDetail
