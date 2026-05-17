import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { apiClient } from '@/lib/api-client'

export const noteKeys = {
  all: ['notes'] as const,
  lists: () => [...noteKeys.all, 'list'] as const,
}

export function useNotes() {
  return useQuery({
    queryKey: noteKeys.lists(),
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/notes')
      if (error) throw new Error('Failed to load notes')
      return data ?? []
    },
  })
}

export function useCreateNote() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (body: { title: string; content?: string }) => {
      const { data, error } = await apiClient.POST('/notes', { body })
      if (error) throw new Error('Failed to create note')
      return data!
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: noteKeys.lists() }),
    onError: () => toast.error('Failed to create note'),
  })
}

export function useUpdateNote() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({
      id,
      ...body
    }: { id: number; title?: string; content?: string; archived?: boolean }) => {
      const { data, error } = await apiClient.PATCH('/notes/{note_id}', {
        params: { path: { note_id: id } },
        body,
      })
      if (error) throw new Error('Failed to update note')
      return data!
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: noteKeys.lists() }),
  })
}

export function useDeleteNote() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await apiClient.DELETE('/notes/{note_id}', {
        params: { path: { note_id: id } },
      })
      if (error) throw new Error('Failed to delete note')
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: noteKeys.lists() }),
    onError: () => toast.error('Failed to delete note'),
  })
}

export function useSummarizeNote() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (noteId: number) => {
      const { data, error } = await apiClient.POST('/ai/summarize', {
        body: { note_id: noteId },
      })
      if (error) throw new Error('Failed to summarize')
      return data!
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: noteKeys.lists() }),
    onError: () => toast.error('AI summarize failed'),
  })
}
