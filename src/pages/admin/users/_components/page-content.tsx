import { usePageContext } from '../_context'
import AdminList from './admin-list'
import InviteForm from './invite-form'
import RevokeDialog from './revoke-dialog'

const PageContent = () => {
  const { isOwner } = usePageContext()
  return <div className="grid max-w-2xl gap-6">
    {isOwner && <InviteForm />}
    <section className="rounded-lg border bg-card p-5">
      <h2 className="mb-2 text-lg font-bold">Admin terdaftar</h2>
      {!isOwner && <p className="mb-4 text-muted-foreground">Hanya owner yang bisa mengundang atau mencabut admin.</p>}
      <AdminList />
    </section>
    <RevokeDialog />
  </div>
}

export default PageContent
