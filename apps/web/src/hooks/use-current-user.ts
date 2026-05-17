import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api-client'
import { getAuthToken } from '@/lib/auth'

export function useCurrentUser() {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/auth/me')
      if (error) throw new Error('Unauthorized')
      return data
    },
    enabled: !!getAuthToken(),
    retry: false,
  })
}
