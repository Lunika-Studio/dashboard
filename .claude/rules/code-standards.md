# Code Standards

- TypeScript strict mode — avoid `any`
- `async/await` at call sites (`_context.tsx`, hooks); service layer uses `new Promise` + `.then/.catch` internally (intentional)
- Always wrap `await serviceCall()` in `try/catch` — services reject on failure
- No nested ternary expressions — use `if/else` or early returns
- No semicolons, single quotes, 2-space indent (Prettier)
- Readability over cleverness; no comments unless the WHY is non-obvious
- Use `AbortController` for requests tied to effects; ignore results after unmount

## Security

- Only the publishable Supabase key in the browser
- Never log tokens, sessions, addresses, receipts, or authorization headers
- Never trust client-side role checks for privileged actions — the API decides

## Avoid

- Global state outside `app-context.tsx`
- Direct `axios` / `supabase` calls from pages or components
- Large files with multiple responsibilities
- Duplicating logic across pages
- Fake/demo data in UI

## AI Instructions

- Follow the `_context.tsx` + `_components/` pattern for new pages
- Use `{ data, status }` return shape and reject-on-failure for services
- Decide whether logic is reusable (→ `src/`) or page-specific (→ page folder)
- Do not change the architecture without clear justification
- Run `npm run typecheck` and `npm run build` before reporting done
