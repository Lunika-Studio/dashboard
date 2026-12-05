// Aturan sama dengan slugify di API; server tetap yang menentukan slug final.
export const slugify = (value: string) => value
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
