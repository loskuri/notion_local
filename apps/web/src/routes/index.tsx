import { createFileRoute, redirect } from '@tanstack/react-router'
import { getAuthToken } from '@/lib/auth'

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    if (getAuthToken()) throw redirect({ to: '/dashboard' })
    throw redirect({ to: '/login' })
  },
})
