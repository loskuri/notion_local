import { formatDistanceToNow } from '@/lib/date'
import { useNotes } from '@/hooks/use-notes'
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
      <div className="flex-1 overflow-y-auto">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="px-4 py-3 border-b border-border">
            <div className="h-3 bg-muted rounded w-3/4 mb-2 animate-pulse" />
            <div className="h-2 bg-muted rounded w-1/2 animate-pulse" />
          </div>
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 text-center">
        <p className="text-sm text-muted-foreground">Failed to load notes</p>
      </div>
    )
  }

  if (filtered.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 text-center">
        <p className="text-sm text-muted-foreground">
          {search ? 'No results' : 'No notes yet'}
        </p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {filtered.map((note) => (
        <button
          key={note.id}
          onClick={() => onSelect(note.id)}
          className={cn(
            'w-full text-left px-4 py-3 border-b border-border hover:bg-muted/50 transition-colors',
            selectedId === note.id && 'bg-muted'
          )}
        >
          <p className="text-sm font-medium truncate">{note.title || 'Untitled'}</p>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {note.content || 'No content'}
          </p>
          <p className="text-[10px] text-muted-foreground mt-1">
            {formatDistanceToNow(note.updated_at)}
          </p>
        </button>
      ))}
    </div>
  )
}
