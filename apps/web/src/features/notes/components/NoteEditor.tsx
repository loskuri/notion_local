import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useNotes, useUpdateNote, useDeleteNote, useSummarizeNote } from '@/hooks/use-notes'
import { useDebounce } from '@/hooks/use-debounce'
import { cn } from '@/lib/utils'

interface Props {
  noteId: number
  onDelete: () => void
}

type SaveStatus = 'saved' | 'saving' | 'unsaved'

export function NoteEditor({ noteId, onDelete }: Props) {
  const { data: notes = [] } = useNotes()
  const note = notes.find((n) => n.id === noteId)

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isDirty, setIsDirty] = useState(false)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')

  const updateNote = useUpdateNote()
  const deleteNote = useDeleteNote()
  const summarize = useSummarizeNote()

  const debouncedTitle = useDebounce(title)
  const debouncedContent = useDebounce(content)

  // Sync when note selection changes
  useEffect(() => {
    if (!note) return
    setTitle(note.title)
    setContent(note.content)
    setIsDirty(false)
    setSaveStatus('saved')
  }, [noteId]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-save on debounced change
  useEffect(() => {
    if (!isDirty) return
    setSaveStatus('saving')
    updateNote
      .mutateAsync({ id: noteId, title: debouncedTitle, content: debouncedContent })
      .then(() => setSaveStatus('saved'))
      .catch(() => setSaveStatus('unsaved'))
  }, [debouncedTitle, debouncedContent]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleTitleChange(v: string) {
    setTitle(v)
    setIsDirty(true)
    setSaveStatus('unsaved')
  }

  function handleContentChange(v: string) {
    setContent(v)
    setIsDirty(true)
    setSaveStatus('unsaved')
  }

  async function handleDelete() {
    if (!confirm('Delete this note?')) return
    await deleteNote.mutateAsync(noteId)
    onDelete()
    toast.success('Note deleted')
  }

  async function handleSummarize() {
    if (!content.trim()) {
      toast.error('Add some content before summarizing')
      return
    }
    await summarize.mutateAsync(noteId)
    toast.success('Summary generated')
  }

  if (!note) return null

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-8 py-3 border-b border-border shrink-0">
        <span
          className={cn(
            'text-xs transition-colors',
            saveStatus === 'saved' && 'text-muted-foreground',
            saveStatus === 'saving' && 'text-muted-foreground animate-pulse',
            saveStatus === 'unsaved' && 'text-muted-foreground'
          )}
        >
          {saveStatus === 'saving' ? 'Saving…' : saveStatus === 'saved' ? 'Saved' : '●'}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSummarize}
            disabled={summarize.isPending}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-muted hover:bg-muted/80 disabled:opacity-50 transition-colors"
          >
            {summarize.isPending ? 'Summarizing…' : '✦ Summarize'}
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteNote.isPending}
            className="px-3 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Editor body */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-12 py-10 w-full">
          <input
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Untitled"
            className="w-full text-3xl font-bold bg-transparent border-none outline-none placeholder:text-muted-foreground/40 mb-6"
          />
          <textarea
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder="Start writing…"
            className="w-full min-h-[400px] bg-transparent border-none outline-none resize-none text-sm leading-7 placeholder:text-muted-foreground/40"
          />

          {note.summary && (
            <div className="mt-10 p-5 rounded-xl border border-border bg-muted/40">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                AI Summary
              </p>
              <p className="text-sm leading-relaxed">{note.summary}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
