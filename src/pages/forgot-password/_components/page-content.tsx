import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ROUTES } from '@/constants/url'
import { usePageContext } from '../_context'

const PageContent = () => {
  const { busy, error, sentTo, isConfigured, handleSubmit, reset } = usePageContext()

  if (!isConfigured) return <section className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8"><h2 className="mb-3 text-xl leading-snug font-bold">Atur ulang password belum diaktifkan</h2><p className="text-muted-foreground">Fitur ini tersedia setelah koneksi Supabase dikonfigurasi.</p></section>

  if (sentTo) return <section className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8" role="status">
    <h2 className="mb-3 text-xl leading-snug font-bold">Cek email kamu</h2>
    <p className="wrap-anywhere text-muted-foreground">Jika {sentTo} terdaftar sebagai admin, link untuk membuat password baru sudah dikirim. Link hanya bisa dipakai satu kali dan ada batas waktunya.</p>
    <p className="mt-3 text-muted-foreground">Belum masuk? Periksa folder spam, atau kirim ulang ke email lain.</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <Button className="h-12" variant="outline" onClick={reset}>Kirim ke email lain</Button>
      <Button asChild className="h-12"><Link to={ROUTES.LOGIN}>Kembali masuk</Link></Button>
    </div>
  </section>

  return <>
    <form className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8" onSubmit={handleSubmit}>
      <p className="text-muted-foreground">Masukkan email admin kamu. Kami kirim link untuk membuat password baru.</p>
      <Label className="mt-5 mb-2 block" htmlFor="email">Email admin</Label>
      <Input className="h-12 text-base" id="email" name="email" type="email" required autoComplete="username" maxLength={254} />
      <Button className="mt-6 h-12 px-5" type="submit" disabled={busy}>{busy ? 'Mengirim link…' : 'Kirim link atur ulang'}</Button>
      <Link className="mt-5 block text-sm underline" to={ROUTES.LOGIN}>Kembali ke halaman masuk</Link>
    </form>
    {error && <p className="mt-4 rounded-sm border border-destructive bg-card p-4 wrap-anywhere text-destructive" role="alert">{error}</p>}
  </>
}

export default PageContent
