import os
from pydantic import BaseModel
from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from elevenlabs.client import ElevenLabs
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
load_dotenv()

app = FastAPI()

# Initialize the client (Make sure ELEVENLABS_API_KEY is set in your environment variables)
elevenlabs = ElevenLabs(api_key=os.getenv("ELEVENLABS_API_KEY"))

class TTSRequest(BaseModel):
    text: str
origins = [
    "http://localhost:5173",
    "http://localhost:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/tts")
def text_to_speech(request: TTSRequest):
    try:
        # Generate the audio stream from ElevenLabs
        audio = elevenlabs.text_to_speech.convert(
            text=request.text,
            voice_id="JBFqnCBsd6RMkjVDRZzb",  
            model_id="eleven_v3",
            output_format="mp3_44100_128",
        )
        
        # Stream it back directly to the browser/client
        return StreamingResponse(audio, media_type="audio/mpeg")
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))