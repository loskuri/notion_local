const TOKEN_KEY = 'ai_workspace_token'

export const getAuthToken = () => localStorage.getItem(TOKEN_KEY)
export const setAuthToken = (token: string) => localStorage.setItem(TOKEN_KEY, token)
export const clearAuthToken = () => localStorage.removeItem(TOKEN_KEY)
