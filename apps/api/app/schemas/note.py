from datetime import datetime
from pydantic import BaseModel


class NoteCreate(BaseModel):
    title: str
    content: str = ""


class NoteUpdate(BaseModel):
    title: str | None = None
    content: str | None = None
    archived: bool | None = None


class NoteOut(BaseModel):
    id: int
    title: str
    content: str
    summary: str | None
    archived: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class SummarizeRequest(BaseModel):
    note_id: int


class SummarizeResponse(BaseModel):
    summary: str
