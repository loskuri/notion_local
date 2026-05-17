import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/stores/auth.store'
import { useCurrentUser } from '@/hooks/use-current-user'
import { useTheme } from '@/hooks/use-theme'
import { NoteList } from './components/NoteList'
import { NoteEditor } from './components/NoteEditor'
import { EmptyState } from './components/EmptyState'
import { CreateNoteDialog } from './components/CreateNoteDialog'

export function DashboardPage() {
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)
  const { data: user } = useCurrentUser()
  const { theme, toggle } = useTheme()

  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)

  function handleLogout() {
    logout()
    navigate({ to: '/login' })
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Left panel */}
      <motion.aside
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
        className="w-72 border-r border-border flex flex-col shrink-0"
      >
        {/* Header */}
        <div className="p-4 border-b border-border shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-primary" />
              <span className="text-sm font-semibold tracking-tight">AI Workspace</span>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              title="New note (N)"
              className="h-7 w-7 flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground text-lg leading-none transition-colors"
            >
              +
            </button>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes…"
            className="w-full bg-muted rounded-lg px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
          />
        </div>

        {/* Note list */}
        <NoteList search={search} selectedId={selectedNoteId} onSelect={setSelectedNoteId} />

        {/* Footer */}
        <div className="px-4 py-3 border-t border-border shrink-0 flex items-center justify-between gap-2">
          <button
            onClick={handleLogout}
            className="text-xs text-muted-foreground hover:text-foreground truncate px-2 py-1.5 rounded-md hover:bg-muted transition-colors"
          >
            {user?.email ?? 'Sign out'}
          </button>
          <button
            onClick={toggle}
            title="Toggle theme"
            className="h-7 w-7 shrink-0 flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors text-sm"
          >
            {theme === 'dark' ? '☀' : '☽'}
          </button>
        </div>
      </motion.aside>

      {/* Right panel */}
      <main className="flex-1 overflow-hidden">
        {selectedNoteId !== null ? (
          <NoteEditor
            key={selectedNoteId}
            noteId={selectedNoteId}
            onDelete={() => setSelectedNoteId(null)}
          />
        ) : (
          <EmptyState onCreate={() => setShowCreate(true)} />
        )}
      </main>

      <CreateNoteDialog
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onCreated={(id) => {
          setShowCreate(false)
          setSelectedNoteId(id)
        }}
      />
    </div>
  )
}
