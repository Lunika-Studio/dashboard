import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ROUTES } from '@/constants/url'
import { usePageContext } from '../_context'

const PageContent = () => {
  const { busy, error, isConfigured, handleSubmit } = usePageContext()
  if (!isConfigured) return <section className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8"><h2 className="mb-3 text-xl leading-snug font-bold">Login admin belum diaktifkan</h2><p className="text-muted-foreground">Panel ini sedang disiapkan. Akses masuk tersedia setelah koneksi Supabase dikonfigurasi.</p></section>

  return <>
    <form className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8" onSubmit={handleSubmit}>
      <p className="text-muted-foreground">Gunakan akun admin yang sudah diberikan akses.</p>
      <Label className="mt-5 mb-2 block" htmlFor="email">Email admin</Label>
      <Input className="h-12 text-base" id="email" name="email" type="email" required autoComplete="username" maxLength={254} />
      <Label className="mt-5 mb-2 block" htmlFor="password">Password</Label>
      <Input className="h-12 text-base" id="password" name="password" type="password" required autoComplete="current-password" />
      <Link className="mt-2 block w-fit py-2 text-sm underline" to={ROUTES.FORGOT_PASSWORD}>Lupa password?</Link>
      <Button className="mt-6 h-12 px-5" type="submit" disabled={busy}>{busy ? 'Sedang masuk…' : 'Masuk'}</Button>
    </form>
    {error && <p className="mt-4 rounded-sm border border-destructive bg-card p-4 wrap-anywhere text-destructive" role="alert">{error}</p>}
  </>
}

export default PageContent
