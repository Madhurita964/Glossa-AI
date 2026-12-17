import httpx

from app.core.config import settings


class TranslationError(Exception):
    def __init__(self, message: str, status: int = 502):
        super().__init__(message)
        self.message, self.status = message, status


def configured() -> bool:
    return bool(settings.deepl_api_key.strip())


def _headers() -> dict[str, str]:
    if not configured():
        raise TranslationError("DeepL is not configured. Add DEEPL_API_KEY to the backend environment.", 503)
    return {
        "Authorization": f"DeepL-Auth-Key {settings.deepl_api_key.strip()}",
        "Content-Type": "application/json",
    }


async def _request(method: str, path: str, *, params: dict | None = None, payload: dict | None = None):
    url = settings.deepl_api_url.rstrip("/") + path
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.request(method, url, headers=_headers(), params=params, json=payload)
    except httpx.TimeoutException:
        raise TranslationError("DeepL took too long to respond. Please try again.", 504)
    except httpx.HTTPError:
        raise TranslationError("DeepL is unavailable right now. Please try again later.", 503)

    if response.status_code == 429:
        raise TranslationError("DeepL rate limit reached. Please wait and try again.", 429)
    if response.status_code in (401, 403):
        raise TranslationError("DeepL rejected the API key. Check DEEPL_API_KEY and the API plan endpoint.", 502)
    if response.status_code == 456:
        raise TranslationError("DeepL usage limit reached for this account.", 429)
    if response.status_code >= 400:
        try:
            detail = response.json().get("message") or response.json().get("detail")
        except (ValueError, AttributeError):
            detail = None
        raise TranslationError(detail or f"DeepL returned an error (HTTP {response.status_code}).", 400 if response.status_code == 400 else 502)
    try:
        return response.json()
    except ValueError:
        raise TranslationError("DeepL returned an invalid response.", 502)


async def languages() -> dict[str, list[dict]]:
    # v3 language metadata identifies source- and target-capable languages separately.
    data = await _request("GET", "/v3/languages", params={"resource": "translate_text"})
    sources, targets = [], []
    for item in data:
        entry = {"code": str(item["lang"]).upper(), "name": item["name"]}
        if item.get("usable_as_source"):
            sources.append(entry)
        if item.get("usable_as_target"):
            targets.append(entry)
    if not sources or not targets:
        raise TranslationError("DeepL did not return a usable language list.", 502)
    return {"source_languages": sources, "target_languages": targets}


async def translate(text: str, source: str, target: str) -> dict:
    payload: dict = {"text": [text], "target_lang": target.upper()}
    # Omitting source_lang tells DeepL to detect the input language automatically.
    if source and source.lower() != "auto":
        payload["source_lang"] = source.upper()
    data = await _request("POST", "/v2/translate", payload=payload)
    translations = data.get("translations") or []
    if not translations or not translations[0].get("text"):
        raise TranslationError("DeepL did not return a translation.", 502)
    result = translations[0]
    detected_source = result.get("detected_source_language") or source
    return {
        "translated_text": result["text"],
        "source": str(detected_source).upper(),
        "target": target.upper(),
    }
