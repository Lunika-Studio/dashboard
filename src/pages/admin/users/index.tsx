import { UserPlus } from 'lucide-react'
import AdminPageHeader from '@/components/layout/admin-page-header'
import { Button } from '@/components/ui/button'
import { useTitle } from '@/hooks/useTitle'
import PageContextProvider, { usePageContext } from './_context'
import PageContent from './_components/page-content'

const AddButton = () => {
  const { isOwner, openInvite } = usePageContext()
  if (!isOwner) return null
  return <Button className="h-11" onClick={openInvite}><UserPlus aria-hidden="true" />Tambah admin</Button>
}

const PageAdminUsers = () => {
  useTitle('Admin')
  return (
    <PageContextProvider>
      <AdminPageHeader title="Admin" description="Undang dan kelola akses admin Lunika." actions={<AddButton />} />
      <div className="mt-6"><PageContent /></div>
    </PageContextProvider>
  )
}
export default PageAdminUsers
