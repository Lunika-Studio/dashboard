# Local Development

1. `nvm use` (Node 24), `npm install`
2. Copy `.env.example` → `.env.local` and fill `VITE_SUPABASE_PUBLISHABLE_KEY`
3. Start the API (`../api`, `npm run dev`, port 4000)
4. `npm run dev` → http://localhost:5173

## Admin account

Login uses a real Supabase user that is also listed in `public.admin_users` (see `../api/docs/SUPABASE_SETUP.md`). Never hardcode or commit admin credentials. Without a matching `admin_users` row, the dashboard shows "Akun ini belum diberikan akses admin."
