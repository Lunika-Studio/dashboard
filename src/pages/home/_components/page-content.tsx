import { usePageContext } from '../_context'

const PageContent = () => {
  const { email, isOwner } = usePageContext()
  return <section className="rounded-lg border bg-card p-5">
    <h2 className="mb-2 text-lg font-bold">Akses admin terverifikasi</h2>
    <p className="mb-3 wrap-anywhere text-muted-foreground">{email} · {isOwner ? 'Owner' : 'Admin'}</p>
    <p className="text-muted-foreground">Kelola pesanan, produk, dan pengaturan toko melalui menu dashboard.</p>
  </section>
}
export default PageContent
