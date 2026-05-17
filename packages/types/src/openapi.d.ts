/**
 * Auto-generated from FastAPI OpenAPI schema.
 * Run: pnpm --filter @ai-workspace/types generate
 */
export interface paths {
  "/auth/register": {
    post: operations["register_auth_register_post"]
  }
  "/auth/login": {
    post: operations["login_auth_login_post"]
  }
  "/auth/me": {
    get: operations["me_auth_me_get"]
  }
  "/notes": {
    get: operations["list_notes_notes_get"]
    post: operations["create_note_notes_post"]
  }
  "/notes/{note_id}": {
    patch: operations["update_note_notes__note_id__patch"]
    delete: operations["delete_note_notes__note_id__delete"]
  }
  "/ai/summarize": {
    post: operations["summarize_note_ai_summarize_post"]
  }
  "/ai/tags": {
    post: operations["generate_tags_ai_tags_post"]
  }
  "/health": {
    get: operations["health_health_get"]
  }
}

export interface components {
  schemas: {
    RegisterRequest: { email: string; password: string }
    LoginRequest: { email: string; password: string }
    UserOut: { id: number; email: string }
    AuthResponse: { access_token: string; token_type: string; user: components["schemas"]["UserOut"] }
    NoteCreate: { title: string; content?: string }
    NoteUpdate: { title?: string | null; content?: string | null; archived?: boolean | null }
    NoteOut: {
      id: number
      title: string
      content: string
      summary: string | null
      archived: boolean
      created_at: string
      updated_at: string
    }
    SummarizeRequest: { note_id: number }
    SummarizeResponse: { summary: string }
  }
}

export interface operations {
  register_auth_register_post: {
    requestBody: { content: { "application/json": components["schemas"]["RegisterRequest"] } }
    responses: { 201: { content: { "application/json": components["schemas"]["AuthResponse"] } } }
  }
  login_auth_login_post: {
    requestBody: { content: { "application/json": components["schemas"]["LoginRequest"] } }
    responses: { 200: { content: { "application/json": components["schemas"]["AuthResponse"] } } }
  }
  me_auth_me_get: {
    responses: { 200: { content: { "application/json": components["schemas"]["UserOut"] } } }
  }
  list_notes_notes_get: {
    responses: { 200: { content: { "application/json": components["schemas"]["NoteOut"][] } } }
  }
  create_note_notes_post: {
    requestBody: { content: { "application/json": components["schemas"]["NoteCreate"] } }
    responses: { 201: { content: { "application/json": components["schemas"]["NoteOut"] } } }
  }
  update_note_notes__note_id__patch: {
    parameters: { path: { note_id: number } }
    requestBody: { content: { "application/json": components["schemas"]["NoteUpdate"] } }
    responses: { 200: { content: { "application/json": components["schemas"]["NoteOut"] } } }
  }
  delete_note_notes__note_id__delete: {
    parameters: { path: { note_id: number } }
    responses: { 204: { content: never } }
  }
  summarize_note_ai_summarize_post: {
    requestBody: { content: { "application/json": components["schemas"]["SummarizeRequest"] } }
    responses: { 200: { content: { "application/json": components["schemas"]["SummarizeResponse"] } } }
  }
  generate_tags_ai_tags_post: {
    requestBody: { content: { "application/json": components["schemas"]["SummarizeRequest"] } }
    responses: { 200: { content: { "application/json": { tags: string[] } } } }
  }
  health_health_get: {
    responses: { 200: { content: { "application/json": { status: string } } } }
  }
}
