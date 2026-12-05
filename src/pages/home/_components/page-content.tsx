import { usePageContext } from '../_context'

const PageContent = () => {
  const { email, isOwner } = usePageContext()
  return <section className="max-w-2xl rounded-lg border bg-card p-5">
    <h2 className="mb-2 text-lg font-bold">Akses admin terverifikasi</h2>
    <p className="mb-3 wrap-anywhere text-muted-foreground">{email} · {isOwner ? 'Owner' : 'Admin'}</p>
    <p className="text-muted-foreground">Pengelolaan produk dan pesanan akan tersedia pada tahap berikutnya.</p>
  </section>
}
export default PageContent
