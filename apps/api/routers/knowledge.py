import uuid
import openai
from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session
from apps.api.core.database import get_db
from apps.api.core.config import settings
from apps.api.models.models import KnowledgeSource, KnowledgeChunk
from apps.api.schemas.knowledge import KnowledgeSourceCreate, KnowledgeSourceResponse
from typing import List

router = APIRouter(prefix="/api/v1/knowledge", tags=["Knowledge & RAG"])

openai.api_key = settings.OPENAI_API_KEY

def get_embedding(text: str) -> List[float]:
    if not settings.OPENAI_API_KEY:
        # Return mock embedding if no OpenAI API key is set in dev mode
        return [0.0] * 1536
    try:
        response = openai.embeddings.create(
            input=[text.replace("\n", " ")],
            model="text-embedding-3-small"
        )
        return response.data[0].embedding
    except Exception:
        return [0.0] * 1536

def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> List[str]:
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunk_size - overlap):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)
    return chunks

@router.post("/sources", response_model=KnowledgeSourceResponse)
def create_knowledge_source(source_in: KnowledgeSourceCreate, organization_id: str, db: Session = Depends(get_db)):
    source_id = str(uuid.uuid4())
    chunks = chunk_text(source_in.content)
    
    source = KnowledgeSource(
        id=source_id,
        organization_id=organization_id,
        assistant_id=source_in.assistant_id,
        source_type=source_in.source_type,
        title=source_in.title,
        status="completed",
        chunk_count=len(chunks)
    )
    db.add(source)
    db.flush()
    
    for idx, chunk_text_content in enumerate(chunks):
        chunk_id = str(uuid.uuid4())
        embedding = get_embedding(chunk_text_content)
        chunk = KnowledgeChunk(
            id=chunk_id,
            source_id=source_id,
            organization_id=organization_id,
            content=chunk_text_content,
            chunk_index=idx,
            embedding=embedding
        )
        db.add(chunk)
        
    db.commit()
    db.refresh(source)
    return source

@router.post("/crawl")
def trigger_website_crawl(url: str, assistant_id: str, organization_id: str):
    from apps.worker.tasks.crawler import crawl_website_task
    task = crawl_website_task.delay(url, assistant_id, organization_id)
    return {
        "message": "Async website crawling task dispatched",
        "task_id": task.id,
        "url": url,
        "status": "processing"
    }

@router.get("/sources", response_model=List[KnowledgeSourceResponse])
def list_knowledge_sources(assistant_id: str, db: Session = Depends(get_db)):
    sources = db.query(KnowledgeSource).filter(KnowledgeSource.assistant_id == assistant_id).all()
    return sources
