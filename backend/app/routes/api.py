from fastapi import APIRouter, HTTPException

from app.core.config import settings
from app.schemas.translate import TranslateRequest
from app.services import translator as svc

router = APIRouter(prefix="/api")


def _guard(text: str):
    if len(text) > settings.max_text_length:
        raise HTTPException(413, f"Text is too long (max {settings.max_text_length} characters).")


async def _run(coro):
    try:
        return await coro
    except svc.TranslationError as exc:
        raise HTTPException(exc.status, exc.message)


@router.get("/health")
async def health():
    return {
        "status": "ok",
        "provider": "deepl",
        "provider_configured": svc.configured(),
        "api_key_set": svc.configured(),
    }


@router.get("/languages")
async def get_languages():
    return await _run(svc.languages())


@router.post("/translate")
async def translate(req: TranslateRequest):
    _guard(req.text)
    if req.source.lower() != "auto" and req.source.upper() == req.target.upper():
        raise HTTPException(400, "Source and target languages must differ.")
    return await _run(svc.translate(req.text, req.source, req.target))
