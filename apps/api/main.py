import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from apps.api.core.config import settings
from apps.api.core.database import init_db
from apps.api.routers import auth, organizations, assistants, knowledge, chat, conversations, leads, analytics

# Initialize database and pgvector extension
init_db()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount embeddable chat widget static files
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")

app.include_router(auth.router)
app.include_router(organizations.router)
app.include_router(assistants.router)
app.include_router(knowledge.router)
app.include_router(chat.router)
app.include_router(conversations.router)
app.include_router(leads.router)
app.include_router(analytics.router)

@app.get("/")
def root():
    return {
        "message": "Welcome to Neolattic AI API",
        "docs": "/docs",
        "widget_script": "/static/widget.js",
        "version": "1.0.0"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}
