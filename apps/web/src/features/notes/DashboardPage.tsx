import { useAuthStore } from '@/stores/auth.store'
import { useNavigate } from '@tanstack/react-router'

export function DashboardPage() {
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate({ to: '/login' })
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-60 border-r border-border flex flex-col gap-1 p-4">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-7 w-7 rounded-md bg-primary" />
          <span className="font-semibold text-sm">AI Workspace</span>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          <SidebarItem label="Notes" active />
          <SidebarItem label="Search" />
          <SidebarItem label="AI Assistant" />
        </nav>
        <button
          onClick={handleLogout}
          className="text-left text-sm text-muted-foreground hover:text-foreground px-2 py-1.5 rounded-md hover:bg-muted"
        >
          Sign out
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-semibold">Notes</h1>
            <button className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90">
              New note
            </button>
          </div>
          <div className="text-center py-24 text-muted-foreground text-sm">
            No notes yet — create your first one.
          </div>
        </div>
      </main>
    </div>
  )
}

function SidebarItem({ label, active }: { label: string; active?: boolean }) {
  return (
    <button
      className={`text-left text-sm px-2 py-1.5 rounded-md w-full ${
        active ? 'bg-muted font-medium' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      }`}
    >
      {label}
    </button>
  )
}
