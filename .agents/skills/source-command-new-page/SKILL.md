---
name: "source-command-new-page"
description: "Migrated source command `new-page`"
---

# source-command-new-page

Use this skill when the user asks to run the migrated source command `new-page`.

## Command Template

# New Page

Scaffold a dashboard page following `.claude/skills/page/SKILL.md`.

## Usage

```
/new-page <domain>/<feature> [list|form|detail]
```

## Steps

1. `src/pages/<domain>/<feature>/index.tsx` — `useTitle`, `PageContextProvider`, `PageLayout`
2. `_context.tsx` — state, fetch via service, handlers, `usePageContext`
3. `_components/page-content.tsx` — loading / error / empty / data states
4. Add path to `ROUTES` (`src/constants/url.ts`)
5. Lazy-import in `src/router.tsx`; nest inside the `AuthLayout` route if private
6. `npm run typecheck && npm run build`

See `.claude/templates/page-template.md`.
