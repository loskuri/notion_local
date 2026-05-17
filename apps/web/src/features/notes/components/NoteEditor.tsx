import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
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

  useEffect(() => {
    if (!note) return
    setTitle(note.title)
    setContent(note.content)
    setIsDirty(false)
    setSaveStatus('saved')
  }, [noteId]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isDirty) return
    setSaveStatus('saving')
    updateNote
      .mutateAsync({ id: noteId, title: debouncedTitle, content: debouncedContent })
      .then(() => setSaveStatus('saved'))
      .catch(() => setSaveStatus('unsaved'))
  }, [debouncedTitle, debouncedContent]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(field: 'title' | 'content', value: string) {
    if (field === 'title') setTitle(value)
    else setContent(value)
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col h-full"
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-8 py-3 border-b border-border shrink-0">
        <AnimatePresence mode="wait">
          <motion.span
            key={saveStatus}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'text-xs tabular-nums',
              saveStatus === 'saved' && 'text-muted-foreground/50',
              saveStatus === 'saving' && 'text-muted-foreground',
              saveStatus === 'unsaved' && 'text-muted-foreground/70'
            )}
          >
            {saveStatus === 'saving' ? 'Saving…' : saveStatus === 'saved' ? 'Saved' : '●'}
          </motion.span>
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSummarize}
            disabled={summarize.isPending}
            className="gap-1.5 text-xs"
          >
            <span className="text-base leading-none">✦</span>
            {summarize.isPending ? 'Summarizing…' : 'Summarize'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={deleteNote.isPending}
            className="text-xs text-muted-foreground hover:text-destructive"
          >
            Delete
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-12 py-10 w-full">
          <input
            value={title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Untitled"
            className="w-full text-3xl font-bold bg-transparent border-none outline-none placeholder:text-muted-foreground/30 mb-6"
          />
          <textarea
            value={content}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Start writing…"
            className="w-full min-h-[400px] bg-transparent border-none outline-none resize-none text-sm leading-7 placeholder:text-muted-foreground/30"
          />

          <AnimatePresence>
            {note.summary && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25 }}
                className="mt-10 p-5 rounded-xl border border-border bg-muted/40"
              >
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                  AI Summary
                </p>
                <p className="text-sm leading-relaxed">{note.summary}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
