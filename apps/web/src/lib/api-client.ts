import createClient from 'openapi-fetch'
import type { paths } from '@ai-workspace/types'
import { getAuthToken, clearAuthToken } from './auth'

export const apiClient = createClient<paths>({
  baseUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
})

apiClient.use({
  onRequest({ request }) {
    const token = getAuthToken()
    if (token) request.headers.set('Authorization', `Bearer ${token}`)
    return request
  },
  onResponse({ response }) {
    if (response.status === 401) clearAuthToken()
    return response
  },
})
