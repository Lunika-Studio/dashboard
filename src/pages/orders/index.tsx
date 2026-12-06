import AdminPageHeader from '@/components/layout/admin-page-header'
import {useTitle} from '@/hooks/useTitle'
import PageContextProvider from './_context'
import PageContent from './_components/page-content'
const PageOrders=()=>{useTitle('Pesanan');return <PageContextProvider><AdminPageHeader title="Pesanan" description="Periksa pembayaran QRIS dan kelola progres pesanan."/><div className="mt-6"><PageContent/></div></PageContextProvider>}
export default PageOrders
