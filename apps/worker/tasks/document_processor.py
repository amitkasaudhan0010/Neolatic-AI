import uuid
import openai
from apps.worker.celery_app import celery
from apps.api.core.database import SessionLocal
from apps.api.models.models import KnowledgeSource, KnowledgeChunk
from apps.api.core.config import settings
from apps.worker.tasks.crawler import get_embedding, chunk_text

openai.api_key = settings.OPENAI_API_KEY

@celery.task(name="tasks.process_document")
def process_document_task(file_text: str, title: str, assistant_id: str, organization_id: str, source_type: str = "pdf"):
    print(f"Starting async document processing for: {title}")
    chunks = chunk_text(file_text)
    db = SessionLocal()
    try:
        source_id = str(uuid.uuid4())
        source = KnowledgeSource(
            id=source_id,
            organization_id=organization_id,
            assistant_id=assistant_id,
            source_type=source_type,
            title=title,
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
        print(f"Successfully processed document '{title}' into {len(chunks)} chunks.")
        return {"status": "completed", "source_id": source_id, "chunk_count": len(chunks)}
    except Exception as e:
        db.rollback()
        print(f"Error processing document '{title}': {e}")
        return {"status": "failed", "error": str(e)}
    finally:
        db.close()
