import json
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(title="Marvin Zúniga - Portfolio", description="Portfolio profesional de Marvin Zúniga, desarrollador Python")

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

with open(BASE_DIR / "data" / "projects.json", encoding="utf-8") as f:
    data = json.load(f)

projects = data["projects"]
skills = data["skills"]


class ContactMessage(BaseModel):
    name: str
    email: str
    message: str


@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse("index.html", {
        "request": request,
        "projects": projects,
        "skills": skills,
        "current_year": datetime.now().year,
    })


@app.get("/api/projects")
async def get_projects():
    return {"projects": projects}


@app.post("/api/contact")
async def send_contact(message: ContactMessage):
    log_file = BASE_DIR / "data" / "messages.jsonl"
    entry = {
        "name": message.name,
        "email": message.email,
        "message": message.message,
        "timestamp": datetime.now().isoformat(),
    }
    with open(log_file, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry) + "\n")
    return {"status": "ok", "detail": "Message sent successfully"}
