import { createFileRoute, redirect } from '@tanstack/react-router'
import { getAuthToken } from '@/lib/auth'
import { DashboardPage } from '@/features/notes/DashboardPage'

export const Route = createFileRoute('/dashboard/')({
  beforeLoad: () => {
    if (!getAuthToken()) throw redirect({ to: '/login' })
  },
  component: DashboardPage,
})
