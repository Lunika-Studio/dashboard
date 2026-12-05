---
name: "source-command-new-service"
description: "Migrated source command `new-service`"
---

# source-command-new-service

Use this skill when the user asks to run the migrated source command `new-service`.

## Command Template

# New Service

Add an API service function following `.claude/skills/api-service/SKILL.md`.

## Usage

```
/new-service <domain> <METHOD> <endpoint> <functionName>
```

Example: `/new-service product GET /v1/admin/products getProducts`

## Steps

1. Add the path to `API_ENDPOINTS` in `src/constants/url.ts`
2. Add request/response types to `src/types/<domain>.d.ts`
3. Add the function to `src/services/<domain>.ts` (create the file if new)
4. Confirm the endpoint exists in `../api/src/build-app.ts` and its contract in `../api/src/contracts`

See `.claude/templates/service-template.md`.
