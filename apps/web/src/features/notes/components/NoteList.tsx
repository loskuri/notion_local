import { motion, AnimatePresence } from 'framer-motion'
import { Skeleton } from '@/components/ui/skeleton'
import { useNotes } from '@/hooks/use-notes'
import { formatDistanceToNow } from '@/lib/date'
import { cn } from '@/lib/utils'

interface Props {
  search: string
  selectedId: number | null
  onSelect: (id: number) => void
}

export function NoteList({ search, selectedId, onSelect }: Props) {
  const { data: notes = [], isLoading, isError } = useNotes()

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  )

  if (isLoading) {
    return (
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="px-3 py-3 rounded-lg space-y-2">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-2.5 w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center">
        <p className="text-xs text-muted-foreground">Failed to load notes</p>
      </div>
    )
  }

  if (filtered.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center">
        <p className="text-xs text-muted-foreground">{search ? 'No results' : 'No notes yet'}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-2">
      <AnimatePresence mode="popLayout" initial={false}>
        {filtered.map((note, i) => (
          <motion.button
            key={note.id}
            layout
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.15, delay: i * 0.03 }}
            onClick={() => onSelect(note.id)}
            className={cn(
              'w-full text-left px-3 py-3 rounded-lg mb-0.5 transition-colors',
              selectedId === note.id
                ? 'bg-muted'
                : 'hover:bg-muted/60'
            )}
          >
            <p className="text-sm font-medium truncate leading-snug">
              {note.title || 'Untitled'}
            </p>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {note.content || 'No content'}
            </p>
            <p className="text-[10px] text-muted-foreground/60 mt-1.5">
              {formatDistanceToNow(note.updated_at)}
            </p>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  )
}
