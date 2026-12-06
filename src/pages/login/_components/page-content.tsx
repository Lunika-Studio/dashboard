import { Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ROUTES } from '@/constants/url'
import { usePageContext } from '../_context'

const PageContent = () => {
  const { busy, error, isConfigured, handleSubmit, passwordVisible, togglePassword } = usePageContext()
  if (!isConfigured) return <Card className="shadow-none"><CardContent><h2 className="mb-3 text-lg font-bold">Login admin belum diaktifkan</h2><p className="text-sm text-muted-foreground">Panel ini sedang disiapkan. Akses masuk tersedia setelah koneksi Supabase dikonfigurasi.</p></CardContent></Card>

  return <Card className="shadow-none"><CardContent>
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <p className="text-sm leading-relaxed text-muted-foreground">Masuk dengan akun admin untuk mengelola toko.</p>
      <div className="grid gap-2">
        <Label htmlFor="email">Email admin</Label>
        <Input className="h-12 text-base md:text-base" id="email" name="email" type="email" required autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={254} disabled={busy} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Input className="h-12 pr-14 text-base md:text-base" id="password" name="password" type={passwordVisible ? 'text' : 'password'} required autoComplete="current-password" disabled={busy} />
          <Button className="absolute top-0 right-0 size-12 rounded-l-none text-muted-foreground hover:text-foreground" variant="ghost" size="icon" type="button" aria-label={passwordVisible ? 'Sembunyikan password' : 'Tampilkan password'} aria-pressed={passwordVisible} aria-controls="password" onClick={togglePassword}>
            {passwordVisible ? <EyeOff aria-hidden="true" className="size-5" /> : <Eye aria-hidden="true" className="size-5" />}
          </Button>
        </div>
        <Link className="-mb-1 flex min-h-11 w-fit items-center text-sm font-medium underline" to={ROUTES.FORGOT_PASSWORD}>Lupa password?</Link>
      </div>
      {error && <p className="text-sm leading-relaxed wrap-anywhere text-destructive" role="alert">{error}</p>}
      <Button className="h-12 w-full text-base" type="submit" disabled={busy}>{busy ? 'Sedang masuk…' : 'Masuk'}</Button>
    </form>
  </CardContent></Card>
}

export default PageContent
