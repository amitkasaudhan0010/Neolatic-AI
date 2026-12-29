from pydantic import BaseModel
from typing import Optional

class KnowledgeSourceCreate(BaseModel):
    assistant_id: str
    source_type: str # pdf, txt, url, faq
    title: str
    content: str # raw text content for ingestion

class KnowledgeSourceResponse(BaseModel):
    id: str
    assistant_id: str
    source_type: str
    title: str
    status: str
    chunk_count: int

    class Config:
        from_attributes = True
