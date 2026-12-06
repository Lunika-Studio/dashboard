import AdminPageHeader from '@/components/layout/admin-page-header'
import {useTitle} from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'
const PageSettings=()=>{useTitle('Pengaturan');return <PageContextProvider><AdminPageHeader title="Pengaturan" description="Checkout, mode maintenance, dan pembayaran."/><div className="mt-6"><PageContent/></div></PageContextProvider>}
export default PageSettings
