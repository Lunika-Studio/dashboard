# Conventions

## Page Convention

- Each page lives in `src/pages/<domain>/<feature>/index.tsx`
- Page-specific context: `_context.tsx` (underscore prefix = internal)
- Page-specific components: `_components/` (main UI in `page-content.tsx`)
- Page-specific hooks/utils: inside the page folder (`_utils/`)

```
src/pages/produk/
├── index.tsx         # useTitle + PageContextProvider + PageLayout
├── _context.tsx      # PageContextProvider + usePageContext
├── _components/
│   └── page-content.tsx
└── form/             # Add/Edit page, same convention
```

Do not move page-specific logic to global folders unless it becomes reusable.

## Components

- Functional components only, arrow function syntax
- **Default export** for components and context providers; **named export** for hooks, utils, services, types
- TypeScript interface or type for all props
- Use `src/components/ui/` first (shadcn/ui). Add new primitives with the shadcn CLI into `src/components/ui/`
- Reusable compound components → `src/components/molecules/`
- Layout: private routes go through `AuthLayout`; page content wrapped in `PageLayout`
- Icons: one icon library only, imported per icon; no raw inline SVG blobs in pages

## Context Pattern

```tsx
const PageContext = createContext<PageContextValue | null>(null)
const PageContextProvider = ({ children }: { children: ReactNode }) => { /* state + handlers */ }
export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the <page> provider')
  return context
}
export default PageContextProvider
```

## Hooks

- All custom hooks start with `use`
- Reusable → `src/hooks/`; page-specific → page folder
- `useAppContext()` throws outside the provider

## Styling

- Tailwind CSS only; theme tokens in `src/index.css`
- No inline styles unless unavoidable
- Follow `docs/DESIGN.md`

## Copy & Data

- Indonesian UI copy, integer IDR (`Intl.NumberFormat('id-ID')`)
- Never invent products, metrics, bank accounts, or credentials. Use honest empty states.

## Utilities

- Pure functions only in `src/utils/` (except `api.ts` / `session.ts` client singletons)
- `errorMessage(err)` — readable Indonesian message from any error shape

## shadcn/ui First

- For every UI component, use shadcn/ui first. Before writing a custom component, check whether shadcn has it (table, dialog, select, badge, card, tabs, dropdown-menu, form controls, ...) and add it to `src/components/ui/`.
- Only build a custom component when shadcn has no equivalent, and compose it from shadcn primitives. Restyle through `className` and theme tokens, not by forking the primitive.
- Add primitives with `npx shadcn@latest add <name>`, then review the diff: the CLI misreads the `utils` alias in `components.json` (`@/utils/classname`) and writes `import { cn } from "cn"` and adds a bogus `cn` npm package. Fix the import to `@/utils/classname` and revert `package.json` / `package-lock.json` before committing.
- Keep the primitive files close to upstream; page-specific tweaks live in the page's `_components/`.

## Feedback (toast)

- Setelah sebuah aksi (simpan, tambah, ubah, hapus, undang, cabut), beri feedback lewat toast shadcn Sonner: `toast.success(...)` bila berhasil dan `toast.error(errorMessage(error))` bila gagal. Jangan memakai banner/teks inline untuk itu.
- Dialog form tetap terbuka saat gagal dan menutup saat berhasil.
- Error saat memuat data (fetch awal) tetap inline di area daftar, dengan tombol "Coba lagi".
- `<Toaster />` dipasang sekali di `main.tsx`. Dashboard memakai tema terang tetap, jangan menambah `next-themes`.
