import uuid
import re
import urllib.request
from html.parser import HTMLParser
import openai
from apps.worker.celery_app import celery
from apps.api.core.database import SessionLocal
from apps.api.models.models import KnowledgeSource, KnowledgeChunk
from apps.api.core.config import settings

openai.api_key = settings.OPENAI_API_KEY

class HTMLTextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.reset()
        self.fed = []
        self.ignore = False

    def handle_starttag(self, tag, attrs):
        if tag in ['script', 'style', 'noscript']:
            self.ignore = True

    def handle_endtag(self, tag):
        if tag in ['script', 'style', 'noscript']:
            self.ignore = False

    def handle_data(self, d):
        if not self.ignore and d.strip():
            self.fed.append(d.strip())

    def get_data(self):
        return " ".join(self.fed)

def extract_text_from_url(url: str) -> str:
    try:
        req = urllib.request.Request(
            url, 
            headers={'User-Agent': 'NeolatticAI-Bot/1.0'}
        )
        with urllib.request.urlopen(req, timeout=10) as response:
            html_content = response.read().decode('utf-8', errors='ignore')
            extractor = HTMLTextExtractor()
            extractor.feed(html_content)
            clean_text = extractor.get_data()
            return re.sub(r'\s+', ' ', clean_text).strip()
    except Exception as e:
        print(f"Error fetching URL {url}: {e}")
        return ""

def get_embedding(text: str):
    if not settings.OPENAI_API_KEY:
        return [0.0] * 1536
    try:
        response = openai.embeddings.create(
            input=[text.replace("\n", " ")],
            model="text-embedding-3-small"
        )
        return response.data[0].embedding
    except Exception:
        return [0.0] * 1536

def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50):
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunk_size - overlap):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)
    return chunks

@celery.task(name="tasks.crawl_website")
def crawl_website_task(url: str, assistant_id: str, organization_id: str):
    print(f"Starting async crawling task for URL: {url}")
    text_content = extract_text_from_url(url)
    if not text_content:
        return {"status": "failed", "reason": "Could not extract text from URL"}

    chunks = chunk_text(text_content)
    db = SessionLocal()
    try:
        source_id = str(uuid.uuid4())
        source = KnowledgeSource(
            id=source_id,
            organization_id=organization_id,
            assistant_id=assistant_id,
            source_type="url",
            title=f"Web Crawl: {url[:50]}",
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
        print(f"Successfully processed URL {url} into {len(chunks)} chunks.")
        return {"status": "completed", "source_id": source_id, "chunk_count": len(chunks)}
    except Exception as e:
        db.rollback()
        print(f"Error saving crawled knowledge: {e}")
        return {"status": "failed", "error": str(e)}
    finally:
        db.close()
