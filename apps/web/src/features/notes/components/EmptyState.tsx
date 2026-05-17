interface Props {
  onCreate: () => void
}

export function EmptyState({ onCreate }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
      <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center text-xl">
        ✦
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">No note selected</p>
        <p className="text-xs text-muted-foreground">Select a note from the list or create a new one</p>
      </div>
      <button
        onClick={onCreate}
        className="mt-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
      >
        New note
      </button>
    </div>
  )
}
