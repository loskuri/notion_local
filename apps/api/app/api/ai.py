from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.session import get_db
from app.models.user import User
from app.models.note import Note
from app.schemas.note import SummarizeRequest, SummarizeResponse
from app.services.ai_provider import get_ai_provider
from app.api.deps import get_current_user

router = APIRouter()


@router.post("/summarize", response_model=SummarizeResponse)
async def summarize_note(
    body: SummarizeRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> SummarizeResponse:
    result = await db.execute(
        select(Note).where(Note.id == body.note_id, Note.user_id == current_user.id)
    )
    note = result.scalar_one_or_none()
    if note is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Note not found")
    if not note.content.strip():
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Note has no content to summarize")
    provider = get_ai_provider()
    summary = await provider.summarize(note.content)
    note.summary = summary
    await db.commit()
    return SummarizeResponse(summary=summary)


@router.post("/tags")
async def generate_tags(
    body: SummarizeRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> dict[str, list[str]]:
    result = await db.execute(
        select(Note).where(Note.id == body.note_id, Note.user_id == current_user.id)
    )
    note = result.scalar_one_or_none()
    if note is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Note not found")
    provider = get_ai_provider()
    raw = await provider.summarize(f"Extract 3-5 relevant tags from this text. Return only comma-separated tags:\n\n{note.content}")
    tags = [t.strip().lower() for t in raw.split(",") if t.strip()]
    return {"tags": tags[:5]}
