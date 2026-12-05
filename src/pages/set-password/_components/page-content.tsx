import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MIN_PASSWORD_LENGTH, usePageContext } from '../_context'

const PageContent = () => {
  const { email, busy, error, handleSubmit } = usePageContext()
  return <>
    <form className="rounded-[8px_32px_8px_8px] bg-card p-6 min-[600px]:p-8" onSubmit={handleSubmit}>
      <p className="wrap-anywhere text-muted-foreground">Atur password untuk {email ?? 'akun ini'}. Kamu memakainya untuk masuk ke dashboard berikutnya.</p>
      <input type="email" name="username" autoComplete="username" value={email ?? ''} readOnly hidden />
      <Label className="mt-5 mb-2 block" htmlFor="password">Password baru</Label>
      <Input className="h-12 text-base" id="password" name="password" type="password" required minLength={MIN_PASSWORD_LENGTH} autoComplete="new-password" aria-describedby="password-hint" />
      <p id="password-hint" className="mt-2 text-sm text-muted-foreground">Minimal {MIN_PASSWORD_LENGTH} karakter.</p>
      <Label className="mt-5 mb-2 block" htmlFor="confirm">Ulangi password</Label>
      <Input className="h-12 text-base" id="confirm" name="confirm" type="password" required minLength={MIN_PASSWORD_LENGTH} autoComplete="new-password" />
      <Button className="mt-6 h-12 px-5" type="submit" disabled={busy}>{busy ? 'Menyimpan…' : 'Simpan password'}</Button>
    </form>
    {error && <p className="mt-4 rounded-sm border border-destructive bg-card p-4 wrap-anywhere text-destructive" role="alert">{error}</p>}
  </>
}
export default PageContent
