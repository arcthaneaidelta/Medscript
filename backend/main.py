from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from faster_whisper import WhisperModel
import os
import shutil
from typing import List
from pydantic import BaseModel
from docx import Document
from io import BytesIO

app = FastAPI()

# Enable CORS for Electron
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Whisper Model (Lazy loading or on start)
# Using 'base' for the prototype speed, can be upgraded to 'large-v3'
model = None

def get_model():
    global model
    if model is None:
        # device="cpu" for broad compatibility, "cuda" if GPU is available
        model = WhisperModel("base", device="cpu", compute_type="int8")
    return model

class ReportRequest(BaseModel):
    transcript: str
    template_type: str # 'summary', 'patient_letter', 'doctor_letter'

@app.post("/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):
    temp_path = f"temp_{file.filename}"
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        whisper = get_model()
        segments, info = whisper.transcribe(temp_path, language="fr", beam_size=5)
        
        full_text = []
        for segment in segments:
            full_text.append({
                "start": segment.start,
                "end": segment.end,
                "text": segment.text.strip()
            })
            
        return {
            "language": info.language,
            "segments": full_text,
            "full_text": " ".join([s["text"] for s in full_text])
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)

@app.post("/generate-report")
async def generate_report(request: ReportRequest):
    # For Phase 1 Prototype, we use a sophisticated template-matching 
    # OR a call to OpenAI if an API key is provided.
    # Here we mock the AI transformation logic with structured templates.
    
    transcript = request.transcript
    t_type = request.template_type
    
    # Mock AI logic based on type
    if t_type == "summary":
        content = f"### Consultation Summary\n\n**Patient**: Jean Dupont\n**Session**: Orthodontic Adjustment\n\n**Key Observations**:\n{transcript[:100]}...\n\n**Next Steps**: Follow-up in 4 weeks."
    elif t_type == "patient_letter":
        content = f"Bonjour Jean,\n\nC'était un plaisir de vous voir aujourd'hui. Suite à notre séance...\n\nCordialement,\nVotre Orthodontiste"
    else:
        content = f"Cher Confrère,\n\nJ'ai examiné M. Dupont ce jour... Les progrès cliniques sont satisfaisants.\n\nBien à vous."
        
    return {"content": content}

@app.post("/export")
async def export_document(content: str, filename: str):
    doc = Document()
    doc.add_heading('MedScript Pro - Medical Report', 0)
    doc.add_paragraph(content)
    
    file_stream = BytesIO()
    doc.save(file_stream)
    file_stream.seek(0)
    
    # Save locally in a specific 'exports' folder
    export_dir = "exports"
    if not os.path.exists(export_dir):
        os.makedirs(export_dir)
        
    target_path = os.path.join(export_dir, f"{filename}.docx")
    with open(target_path, "wb") as f:
        f.write(file_stream.read())
        
    return {"status": "success", "path": target_path}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
