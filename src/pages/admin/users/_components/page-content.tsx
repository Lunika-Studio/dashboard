import { Link } from 'react-router'
import { ROUTES } from '@/constants/url'
import { usePageContext } from '../_context'
import AdminList from './admin-list'
import InviteForm from './invite-form'
import RevokeDialog from './revoke-dialog'

const PageContent = () => {
  const { isOwner } = usePageContext()
  return <div className="grid gap-8">
    <Link className="w-fit text-sm underline" to={ROUTES.HOME}>Kembali ke dashboard</Link>
    {isOwner && <InviteForm />}
    <section className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8">
      <h2 className="mb-2 text-xl font-bold">Admin terdaftar</h2>
      {!isOwner && <p className="mb-4 text-muted-foreground">Hanya owner yang bisa mengundang atau mencabut admin.</p>}
      <AdminList />
    </section>
    <RevokeDialog />
  </div>
}

export default PageContent
