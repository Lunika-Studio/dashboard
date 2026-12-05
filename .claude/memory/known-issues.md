# Known Issues

Track recurring bugs, edge cases, and gotchas.

## Template

```
### [Issue Title]
- **Discovered:** YYYY-MM-DD
- **Status:** open | resolved | wontfix
- **Area:** auth, API layer, routing, ...
- **Symptom:**
- **Root cause:**
- **Fix / Workaround:**
```

## Active Issues

### Admin login not verified end to end
- **Discovered:** 2026-12-05
- **Status:** open
- **Area:** auth
- **Symptom:** Login cannot be completed locally
- **Root cause:** `VITE_SUPABASE_PUBLISHABLE_KEY` (dashboard) and `DATABASE_URL` / `SUPABASE_SECRET_KEY` (api) are empty; no admin user inserted into `public.admin_users` yet
- **Fix / Workaround:** Create the Supabase user, insert into `admin_users`, fill env files, restart dev servers
