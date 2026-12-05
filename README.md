# Lulika Dashboard

Standalone React/Vite application with Tailwind CSS 4 and shadcn/ui, with its own Git repository and Vercel project. No parent/sibling files are required.

```sh
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:5173. Set VITE_API_URL, VITE_SUPABASE_URL, and VITE_SUPABASE_PUBLISHABLE_KEY. A valid session must also pass the API admin membership check.

Checks: `npm run typecheck` and `npm run build`.

## Vercel

Import this folder's repository into a separate Vercel project. Root Directory: `.`; Framework: Vite; install: `npm ci`; build: `npm run build`; output: `dist`; Node: 24.x. No external files are required.

Set VITE_ environment variables before building; they become public browser bundle values. Never use a secret/service-role key or database password here. vercel.json handles SPA route fallback.

Git origin: https://github.com/Lulika-Studio/dashboard.

Current UI covers login/session verification only. Product/order management remains to be implemented. Design: docs/DESIGN.md. UI components live in src/components/ui; theme tokens live in src/index.css. Add components with `npx shadcn@latest add <component>`. HTTP response types: src/types/*.d.ts. Structure and agent rules follow Bareksa bareksa-sabo; see CLAUDE.md and .claude/.
