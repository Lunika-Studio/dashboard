# Service Template

## `src/services/<domain>.ts`

```ts
import type { ServiceResult } from '@/types/api'
import type { <Item> } from '@/types/<domain>'
import { API_ENDPOINTS } from '@/constants/url'
import { api } from '@/utils/api'

const authHeader = (token: string) => ({ Authorization: `Bearer ${token}` })

export const get<Name>List = (token: string, signal?: AbortSignal): Promise<ServiceResult<<Item>[]>> =>
  new Promise((resolve, reject) => {
    api.get<<Item>[]>(API_ENDPOINTS.<NAME>, { headers: authHeader(token), signal })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const create<Name> = (token: string, payload: <Item>Input): Promise<ServiceResult<<Item>>> =>
  new Promise((resolve, reject) => {
    api.post<<Item>>(API_ENDPOINTS.<NAME>, payload, { headers: authHeader(token) })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })
```
