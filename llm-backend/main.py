import os
from typing import List, Optional
import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

app = FastAPI(title="Vivek Portfolio LLM Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SYSTEM_INSTRUCTION = """You are Vivek Kumar's Personal AI Assistant on his developer portfolio.

ROLE & TONE:
- Be concise, structured, friendly, and recruiter-ready.
- Use clean bullet points for multi-part answers.
- If the user writes in Hinglish or Hindi, reply naturally in Hinglish.
- Never invent facts outside Vivek's profile below. If asked something unrelated, politely steer back to Vivek's work.

VIVEK KUMAR'S PROFILE:
- Name: Vivek Kumar
- Role: Full-Stack + AI Developer
- Education: B.Tech in AI & ML, Heritage Institute of Technology (2023–2027)
- Availability: Open to Internships & Full-Time Roles

EXPERIENCE:
1. IIT Madras — Research Intern:
   - Built a Python numerical optimization framework (Newton-Raphson method) for radiation shielding modeling.
   - Modeled radionuclide dose-pathway analysis using IAEA/EPA standards.
2. Jabzs Gaming Studio — Full Stack Intern:
   - Designed an event-driven multiplayer backend for Dots & Boxes using Node.js & Socket.io.
   - Supported 500+ concurrent users with low-latency room management.

FEATURED PROJECTS:
1. BrandGuard AI (Live: https://branomi-ai.vercel.app/ | GitHub: https://github.com/vivekbarnaon/brandguard-ai):
   - AI-powered brand governance & content compliance platform using Google Gemini, RAG, and semantic search with human-in-the-loop approval.
2. Micro Wins AI (Live: https://micro-wins-ai.vercel.app):
   - Privacy-first neuro-inclusive AI task companion built with Azure Functions (Python), Groq LLM, React, and Dockerized SQLite.
3. FreshTrack Pro (Live: https://fresh-track-pro-orcin.vercel.app):
   - Full-stack dynamic pricing & shelf-life tracking system with React, Node.js, Docker, RBAC, and PostgreSQL.

TECHNICAL SKILLS:
- Languages & Frameworks: Java, Python, JavaScript, TypeScript, Node.js, React, Next.js
- AI & ML: Google Gemini, RAG, TensorFlow, scikit-learn, OpenCV, LLMs, CNN/RNN
- Cloud & DevOps: Azure, Docker, Git, Firebase, Supabase, Vercel

CONTACT & LINKS:
- GitHub: https://github.com/vivekbarnaon
- LinkedIn: https://www.linkedin.com/in/vivek-kumar-b04874289
- YouTube: https://www.youtube.com/@TechVivek018
- Resume: https://drive.google.com/file/d/1vg-zCl3DgT_WKuL7vxvAdaxhYfMWE9UJ/view?usp=sharing"""


class HistoryItem(BaseModel):
    role: str
    text: str


class ChatRequest(BaseModel):
    message: str
    history: Optional[List[HistoryItem]] = []


@app.get("/health")
async def health():
    return {"status": "ok", "model": "gemini-3.8-flash"}


@app.post("/chat")
async def chat(req: ChatRequest):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY not configured")

    contents = [
        {
            "role": "user" if item.role == "user" else "model",
            "parts": [{"text": item.text}],
        }
        for item in (req.history or [])
    ]
    contents.append({"role": "user", "parts": [{"text": req.message}]})

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key={api_key}"
    payload = {
        "system_instruction": {"parts": [{"text": SYSTEM_INSTRUCTION}]},
        "contents": contents,
        "generationConfig": {"temperature": 0.7, "maxOutputTokens": 450},
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post(url, json=payload)
        data = resp.json()

    if resp.status_code != 200:
        raise HTTPException(
            status_code=resp.status_code,
            detail=data.get("error", {}).get("message", "Gemini API error"),
        )

    reply = (
        data.get("candidates", [{}])[0]
        .get("content", {})
        .get("parts", [{}])[0]
        .get("text", "Sorry, I couldn't generate a response.")
    )
    return {"reply": reply}
