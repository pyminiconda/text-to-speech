# 🎙️ Vocalize — Text to Speech App

A full-stack Text-to-Speech web application that converts your text into lifelike audio using the **ElevenLabs AI** voice synthesis API.

Built with a **FastAPI** backend and a **React + Vite** frontend.

![screenshot](./screenshot.png)

---

## ✨ Features

- 🔊 Convert any text to natural-sounding speech instantly
- ⚡ Streaming audio response — playback starts immediately
- 🎨 Custom-styled audio player (no default browser controls)
- 💎 Glassmorphism UI with smooth animations
- 📱 Fully responsive design

---

## 🛠️ Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, Vite, Vanilla CSS         |
| Backend  | Python, FastAPI, Uvicorn            |
| AI / TTS | ElevenLabs API (`eleven_v3` model)  |
| Deps     | `uv` (Python), `npm` (Node)         |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Python](https://www.python.org/) (3.14+)
- [uv](https://docs.astral.sh/uv/) package manager
- An [ElevenLabs API key](https://elevenlabs.io/app/settings/api-keys)

---

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/text-to-speech.git
cd text-to-speech
```

---

### 2. Backend Setup

```bash
cd backend

# Copy the environment variable template
cp .env.example .env
```

Open `.env` and paste your ElevenLabs API key:

```env
ELEVENLABS_API_KEY=your_actual_api_key_here
```

Install dependencies and run the server:

```bash
uv sync
uv run uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.

---

### 3. Frontend Setup

```bash
cd frontend

npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 📁 Project Structure

```
text-to-speech/
├── backend/
│   ├── main.py              # FastAPI app & /tts endpoint
│   ├── pyproject.toml       # Python dependencies (uv)
│   └── .env.example         # Environment variable template
│
└── frontend/
    └── src/
        ├── App.jsx              # Main app component
        ├── useTextToSpeech.jsx  # API hook
        ├── CustomAudioPlayer.jsx# Custom audio player component
        └── index.css            # Global styles
```

---

## 🔌 API Reference

### `POST /tts`

Converts text to speech and streams the audio back.

**Request Body:**
```json
{
  "text": "Hello, world!"
}
```

**Response:** `audio/mpeg` stream

---

## ⚠️ Important Notes

- **Never commit your `.env` file.** It is listed in `.gitignore` for your protection.
- The `ELEVENLABS_API_KEY` grants access to your ElevenLabs account — keep it secret.

---

## 📄 License

MIT License — feel free to use and modify for your own projects.
