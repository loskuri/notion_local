import { createFileRoute, redirect } from '@tanstack/react-router'
import { getAuthToken } from '@/lib/auth'
import { RegisterPage } from '@/features/auth/RegisterPage'

export const Route = createFileRoute('/register')({
  beforeLoad: () => {
    if (getAuthToken()) throw redirect({ to: '/dashboard' })
  },
  component: RegisterPage,
})
