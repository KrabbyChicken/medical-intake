#sets up FastAPI app
#CORS middleware so frontend can make requests
#submit endpoint that logs data

import openai
from backend.models import SessionLocal, Submission
from dotenv import load_dotenv
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
#for secure encryption
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBasic, HTTPBasicCredentials
import secrets

security = HTTPBasic()


class FormData(BaseModel):
    name: str
    dob: str
    email: EmailStr
    symptoms: str
    history: str

load_dotenv()
openai.api_key = os.getenv("OPENAI_API_KEY")

app = FastAPI()

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/submit")
async def submit_form(data: FormData):
    print("Received form data:", data.dict())

    response = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[
            {"role": "system", "content": "You are a medical intake assistant. Summarize and triage the following patient data. Flag urgent symptoms and give a list of potential diagnoses with reasons."},
            {"role": "user", "content": f"{data.dict()}"}
        ]
    )

    ai_summary = response.choices[0].message.content
    print("AI Summary:", ai_summary)

    db = SessionLocal()
    submission = Submission(
        name=data.name,
        dob=data.dob,
        email=data.email,
        symptoms=data.symptoms,
        history=data.history,
        ai_summary=ai_summary
    )
    db.add(submission)
    db.commit()
    db.close()

    return {
        "message": "Form saved to database",
        "ai_summary": ai_summary
    }

@app.get("/submissions")
def get_submissions(credentials: HTTPBasicCredentials = Depends(security)):
    correct_username = secrets.compare_digest(credentials.username, "admin")
    correct_password = secrets.compare_digest(credentials.password, os.getenv("ADMIN_PASSWORD"))

    if not (correct_username and correct_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
            headers={"WWW-Authenticate": "Basic"},
        )

    db = SessionLocal()
    results = db.query(Submission).all()
    db.close()
    return results



