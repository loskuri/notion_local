import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface Props {
  onCreate: () => void
}

export function EmptyState({ onCreate }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center justify-center h-full gap-4 text-center p-8"
    >
      <div className="h-14 w-14 rounded-2xl bg-muted flex items-center justify-center text-2xl select-none">
        ✦
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">No note selected</p>
        <p className="text-xs text-muted-foreground">
          Pick a note from the list or create a new one
        </p>
      </div>
      <Button size="sm" onClick={onCreate}>
        New note
      </Button>
    </motion.div>
  )
}
