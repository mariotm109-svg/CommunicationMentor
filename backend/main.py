import os

import httpx

from dotenv import load_dotenv

from fastapi import FastAPI
from fastapi import Query
from fastapi.middleware.cors import CORSMiddleware

from fastapi.responses import FileResponse
from pathlib import Path

from fastapi import UploadFile
from fastapi import File

load_dotenv()

XAI_API_KEY = os.getenv("XAI_API_KEY")

CACHE_DIR = Path("./audio_cache")
CACHE_DIR.mkdir(exist_ok=True)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "Communication Mentor Backend Running"
    }


@app.get("/question")
async def question(q: str = Query("")):

    if not XAI_API_KEY:
        return {
            "answer": "ERROR: No API key found."
        }

    try:

        payload = {
            "model": "grok-4",
            "messages": [
                {
                    "role": "system",
                    "content":
                    (
                        "You are a helpful communication coach. "
                        "Keep answers concise and practical."
                    )
                },
                {
                    "role": "user",
                    "content": q
                }
            ]
        }

        async with httpx.AsyncClient(timeout=60.0) as client:

            response = await client.post(
                "https://api.x.ai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {XAI_API_KEY}",
                    "Content-Type": "application/json"
                },
                json=payload
            )

        response.raise_for_status()

        data = response.json()

        answer = data["choices"][0]["message"]["content"]

        return {
            "answer": answer
        }

    except Exception as e:

        return {
            "answer": f"Grok API Error: {str(e)}"
        }
@app.get("/quiz")
async def quiz():

    if not XAI_API_KEY:
        return {
            "quiz": "ERROR: No API key found."
        }

    try:

        payload = {
            "model": "grok-4",
            "messages": [
                {
                    "role": "system",
                    "content":
                    (
                        "You are an educational coach. "
                        "Create a short knowledge check based on the lesson "
                        "'Active Listening Skills'. "
                        "Generate exactly three quiz questions. "
                        "Use a mix of multiple choice and true/false questions. "
                        "Number them 1, 2, and 3. "
                        "Do NOT provide the answers."
                    )
                },
                {
                    "role": "user",
                    "content":
                    "Generate a quiz about Active Listening Skills."
                }
            ]
        }

        async with httpx.AsyncClient(timeout=60.0) as client:

            response = await client.post(
                "https://api.x.ai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {XAI_API_KEY}",
                    "Content-Type": "application/json"
                },
                json=payload
            )

        response.raise_for_status()

        data = response.json()

        quiz_text = data["choices"][0]["message"]["content"]

        return {
            "quiz": quiz_text
        }

    except Exception as e:

        return {
            "quiz":
            f"Grok API Error: {str(e)}"
        }

@app.get("/narrate")
async def narrate():

    if not XAI_API_KEY:
        return {
            "error": "No API key."
        }

    lesson_text = """
    Active listening is one of the most important skills for effective communication.
    It involves fully concentrating on what another person is saying,
    understanding the message, responding appropriately,
    and confirming understanding.
    """

    audio_file = CACHE_DIR / "lesson.mp3"

    try:

        payload = {
            "text": lesson_text,
            "voice_id": "eve",
            "language": "en"
        }

        async with httpx.AsyncClient(timeout=60.0) as client:

            response = await client.post(
                "https://api.x.ai/v1/tts",
                headers={
                    "Authorization": f"Bearer {XAI_API_KEY}",
                    "Content-Type": "application/json"
                },
                json=payload
            )

        response.raise_for_status()

        audio_file.write_bytes(response.content)

        return FileResponse(
            audio_file,
            media_type="audio/mpeg"
        )

    except Exception as e:

        return {
            "error": str(e)
        }

@app.post("/dictate")
async def dictate(
    file: UploadFile = File(...)
):

    if not XAI_API_KEY:
        return {
            "text": "ERROR: No API key found."
        }

    try:

        audio_bytes = await file.read()

        files = {
            "file": (
                file.filename,
                audio_bytes,
                file.content_type
            )
        }

        data = {
            "model": "grok-voice-transcribe-2.0"
        }

        async with httpx.AsyncClient(timeout=60.0) as client:

            response = await client.post(
                "https://api.x.ai/v1/stt",
                headers={
                    "Authorization":
                    f"Bearer {XAI_API_KEY}"
                },
                data=data,
                files=files
            )

        response.raise_for_status()

        result = response.json()

        return {
            "text":
            result.get("text", "")
        }

    except Exception as e:

        return {
            "text":
            f"STT Error: {str(e)}"
        }

@app.get("/expand")
async def expand():

    if not XAI_API_KEY:
        return {
            "expansion": "ERROR: No API key found."
        }

    try:

        payload = {
            "model": "grok-4",
            "messages": [
                {
                    "role": "system",
                    "content":
                    (
                        "You are a communication coach. "
                        "Expand the lesson on Active Listening Skills. "
                        "Provide a simple explanation, "
                        "a practical workplace example, "
                        "and one actionable tip."
                    )
                }
            ]
        }

        async with httpx.AsyncClient(timeout=60.0) as client:

            response = await client.post(
                "https://api.x.ai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {XAI_API_KEY}",
                    "Content-Type": "application/json"
                },
                json=payload
            )

        response.raise_for_status()

        data = response.json()

        expansion = data["choices"][0]["message"]["content"]

        return {
            "expansion": expansion
        }

    except Exception as e:

        return {
            "expansion":
            f"Grok API Error: {str(e)}"
        }
