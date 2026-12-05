import { usePageContext } from '../_context'
import AdminList from './admin-list'
import InviteDialog from './invite-dialog'
import RevokeDialog from './revoke-dialog'

const PageContent = () => {
  const { isOwner } = usePageContext()
  return <div className="grid gap-4">
    {!isOwner && <p className="text-muted-foreground">Hanya owner yang bisa menambah atau mencabut admin.</p>}
    <section className="rounded-lg border bg-card">
      <AdminList />
    </section>
    <InviteDialog />
    <RevokeDialog />
  </div>
}

export default PageContent
