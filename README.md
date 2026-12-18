# Communication Mentor

**A Windows-first desktop AI learning companion powered by the Grok API.**

[Watch the Communication Mentor demo video on YouTube](https://youtube.com/shorts/VbadtV5R3qI?feature=share)

Communication Mentor is a working proof of concept showing how AI tutoring and voice assistance can enhance educational content in a desktop workspace. It explores a future modernization layer for existing browser-based learning systems, without requiring those systems to be rebuilt.

The current demonstration uses a sample lesson, **Communication Excellence Academy: Module 4 — Active Listening Skills**, displayed in a React panel. **Live embedding, reading, or editing of third-party learning websites is planned, not yet implemented.**

## Demonstrated features

- **Ask Question — Grok Chat:** Type a question and receive AI-generated communication coaching.
- **Record Question — Grok Speech-to-Text:** Capture a short microphone recording, transcribe it through Grok STT, and populate the question field. The user can then submit the question to Grok Chat.
- **Read Lesson — Grok Text-to-Speech:** Narrate the sample lesson aloud using Grok TTS.
- **Generate Quiz — Grok Chat:** Generate a short knowledge check about active listening, including multiple-choice and true/false questions.
- **Expand Lesson — Grok Chat:** Produce additional explanations and practical examples of the sample topic.
- **Reflection exercise:** Display a text area for a learner's written response. Submission to an external training portal is **not yet implemented**.

These features have been exercised in the desktop prototype. The current backend uses fixed sample lesson context; automatic extraction of live lesson content is future work. Audio caching by content hash is **not implemented** in the current backend.

## Architecture

```text
Communication Mentor desktop (Tauri v2 + React + TypeScript)
  |-- Lesson workspace: sample lesson and reflection field
  |-- AI tutor: question, quiz, expansion, narration, microphone capture
  |
  | HTTP requests / audio uploads
  v
FastAPI backend (Python, local development server)
  |-- GET  /question  --> Grok Chat
  |-- GET  /quiz      --> Grok Chat
  |-- GET  /expand    --> Grok Chat
  |-- GET  /narrate   --> Grok Text-to-Speech
  |-- POST /dictate   --> Grok Speech-to-Text
  |
  v
xAI Grok API (API key held only by the backend)
```

This prototype was developed and tested incrementally in **Visual Studio Code**, using Tauri, React, TypeScript, Python/FastAPI and direct Grok API integration. It was **not generated using Grok Build**.

## Quick start (Windows PowerShell)

### Prerequisites

- Node.js and npm
- Rust and Cargo using the Windows MSVC toolchain
- Microsoft C++ Build Tools and WebView2 as required for Tauri on Windows
- Python 3.13 or a compatible supported Python installation
- An xAI API key with appropriate usage credits and voice API access

### 1. Set up the backend

Open PowerShell in the repository root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install fastapi uvicorn httpx python-dotenv python-multipart
```

Create `backend/.env` containing:

```dotenv
XAI_API_KEY=your-own-xai-api-key
```

**Never commit `.env` or paste an API key into frontend source.** The repository's `.gitignore` is intended to exclude `.env` and other local/generated files.

Start FastAPI:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The backend test routes and interactive documentation are available at `http://127.0.0.1:8000/docs` while running locally. Keep this terminal running.

### 2. Run the desktop app

Open a **second** PowerShell terminal in the repository root:

```powershell
npm install
npm run tauri dev
```

Wait for the Communication Mentor desktop window. The application currently expects the FastAPI backend on port `8000` during local development.

### 3. Try the demo

1. Click **Read Lesson** to hear the sample lesson narrated.
2. Type a question and click **Ask Question** to get a Grok-generated answer.
3. Click **Generate Quiz** or **Expand Lesson**.
4. Click **Record Question**, speak for the short recording period, check the transcription in the question field, then click **Ask Question**.

**Development-only note:** This is a local proof of concept, not a hardened production service. The backend's broad CORS configuration, local HTTP transport, lack of authentication, and public deployment controls must be reviewed before connecting it to a hosted service.

## Planned development (not yet demonstrated)

- Multi-webview integration with authorized legacy education portals.
- User-controlled extraction of lesson content and consent-based form assistance.
- Knowledge-base retrieval to support richer, source-grounded tutoring.
- Realtime conversational voice tutoring and interruption handling.
- Production authentication, security controls, persistent storage and scalable hosting.

## Intended application

The prototype targets a broad class of legacy training systems that could benefit from accessible narration, interactive tutoring and voice-assisted input. Any market-size estimate, including a potential **265,000+ learner** audience, remains a planning assumption pending independent validation and is **not** a demonstrated user count.

## Status

**Working local desktop prototype.** Grok Chat, TTS and STT have been exercised; integration with external legacy websites remains future work.
