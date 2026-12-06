/** Tanda bintang merah untuk field wajib diisi. Input-nya tetap memakai `required` atau `aria-required` untuk pembaca layar. */
const RequiredMark = () => <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>

export const RequiredNote = () => <p className="text-sm text-muted-foreground"><span className="text-destructive" aria-hidden="true">*</span> wajib diisi</p>

export default RequiredMark
