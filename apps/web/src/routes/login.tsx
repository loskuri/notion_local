import { createFileRoute, redirect } from '@tanstack/react-router'
import { getAuthToken } from '@/lib/auth'
import { LoginPage } from '@/features/auth/LoginPage'

export const Route = createFileRoute('/login')({
  beforeLoad: () => {
    if (getAuthToken()) throw redirect({ to: '/dashboard' })
  },
  component: LoginPage,
})
