#!/usr/bin/env python3
"""
HTTP wrapper for https://github.com/rany2/edge-tts (Microsoft Edge neural TTS).

Deployed on Vercel as the `tts` service (see vercel.json): the top-level rewrite
`/api/(.*)` routes here and the service receives the full path, so routes live
under `/api` — the web app calls `GET /api/tts?text=…` same-origin.

Run locally from the repo root:

  cd tts-server && pip install -r requirements.txt && python server.py

Or: npm run tts   (serves http://127.0.0.1:8787/api/tts)

Default voice: Japanese neural (Nanami). Override with IMO_TTS_VOICE.

The iOS app (Capacitor) is served from capacitor://localhost and the Android app from
https://localhost. Both call the deployed service cross-origin at
https://www.imojapanese.com/api, so /api/tts allows those origins (see APP_ORIGINS).
"""
from __future__ import annotations

import io
import os
import asyncio

import edge_tts
import uvicorn
from fastapi import APIRouter, FastAPI, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware

DEFAULT_VOICE = "ja-JP-NanamiNeural"
HOST = os.environ.get("IMO_TTS_HOST", "127.0.0.1")
PORT = int(os.environ.get("IMO_TTS_PORT", "8787"))
VOICE = os.environ.get("IMO_TTS_VOICE", DEFAULT_VOICE)
CORS_ORIGINS = os.environ.get("IMO_TTS_CORS", "")
# The apps' origins. A clip's origin comes from its URL, not the request's Origin
# header, because Vercel's CDN caches clips by URL (Cache-Control below): a copy
# cached from a website request must still be readable by the iOS app, so plain URLs
# allow the iOS app. The Android app adds app=android, which keeps its clips in their
# own cache entries. Browsers ignore the header same-origin.
APP_ORIGINS = {"ios": "capacitor://localhost", "android": "https://localhost"}


app = FastAPI(title="imo edge-tts bridge")
api = APIRouter(prefix="/api")


def _enable_cors(origins: str) -> None:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins.split(","),
        allow_methods=["GET", "OPTIONS"],
        allow_headers=["*"],
    )


# On Vercel the web app calls this service same-origin, so CORS stays off unless
# IMO_TTS_CORS is set explicitly. The local bridge enables it in main().
if CORS_ORIGINS:
    _enable_cors(CORS_ORIGINS)


async def _synthesize_mp3(text: str) -> bytes:
    communicate = edge_tts.Communicate(text, VOICE)
    buf = io.BytesIO()
    async for chunk in communicate.stream():
        if isinstance(chunk, dict) and chunk.get("type") == "audio":
            buf.write(chunk["data"])
    out = buf.getvalue()
    if not out:
        raise HTTPException(status_code=502, detail="No audio returned from Edge TTS")
    return out


@api.get("/health")
async def health() -> dict:
    return {"ok": True, "voice": VOICE, "edge_tts": "rany2/edge-tts"}


@api.get("/tts")
async def tts(
    text: str = Query(..., min_length=1, max_length=500),
    app_name: str = Query("ios", alias="app", max_length=16),
) -> Response:
    origin = APP_ORIGINS.get(app_name, APP_ORIGINS["ios"])
    text = text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="missing text")
    try:
        audio = await _synthesize_mp3(text)
        return Response(
            content=audio,
            media_type="audio/mpeg",
            headers={"Cache-Control": "public, max-age=86400", "Access-Control-Allow-Origin": origin},
        )
    except HTTPException:
        raise
    except asyncio.CancelledError:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


app.include_router(api)


def main() -> None:
    if not CORS_ORIGINS:
        # Local dev: the static app on :5173 calls this bridge on :8787 cross-origin.
        _enable_cors("*")
    print(f"imo edge-tts bridge at http://{HOST}:{PORT}/api  (voice={VOICE})", flush=True)
    uvicorn.run(app, host=HOST, port=PORT, reload=False)


if __name__ == "__main__":
    main()
