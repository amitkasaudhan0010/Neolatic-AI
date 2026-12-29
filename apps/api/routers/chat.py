import uuid
import openai
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from apps.api.core.database import get_db
from apps.api.core.config import settings
from apps.api.models.models import Assistant, KnowledgeChunk, KnowledgeSource, Conversation, Message
from apps.api.schemas.chat import ChatMessageRequest, ChatMessageResponse
from apps.api.routers.knowledge import get_embedding

router = APIRouter(prefix="/api/v1/chat", tags=["AI Chat & RAG"])

openai.api_key = settings.OPENAI_API_KEY

@router.post("/completions", response_model=ChatMessageResponse)
def chat_completion(chat_in: ChatMessageRequest, db: Session = Depends(get_db)):
    assistant = db.query(Assistant).filter(Assistant.id == chat_in.assistant_id).first()
    if not assistant:
        raise HTTPException(status_code=404, detail="Assistant not found")

    # 1. Find or create active conversation session
    conversation = None
    if chat_in.conversation_id:
        conversation = db.query(Conversation).filter(Conversation.id == chat_in.conversation_id).first()
    
    if not conversation:
        conv_id = chat_in.conversation_id or str(uuid.uuid4())
        conversation = Conversation(
            id=conv_id,
            assistant_id=assistant.id,
            organization_id=assistant.organization_id,
            visitor_id=f"visitor-{conv_id[:8]}",
            status="active"
        )
        db.add(conversation)
        db.flush()

    # 2. Persist incoming user message
    user_msg = Message(
        id=str(uuid.uuid4()),
        conversation_id=conversation.id,
        role="user",
        content=chat_in.message,
        tokens_used=len(chat_in.message.split())
    )
    db.add(user_msg)

    # 3. Get embedding for user query
    query_embedding = get_embedding(chat_in.message)

    # 4. Retrieve relevant chunks using pgvector cosine distance
    retrieved_chunks = []
    if settings.OPENAI_API_KEY and query_embedding != [0.0] * 1536:
        try:
            chunks = db.query(KnowledgeChunk)\
                .filter(KnowledgeChunk.organization_id == assistant.organization_id)\
                .order_by(KnowledgeChunk.embedding.cosine_distance(query_embedding))\
                .limit(4).all()
            retrieved_chunks = chunks
        except Exception as e:
            print(f"Vector search warning: {e}")

    # Build context from retrieved knowledge
    context_text = "\n\n".join([chunk.content for chunk in retrieved_chunks])
    
    system_prompt = f"""{assistant.system_prompt}

You have access to the following knowledge base context to help answer the user's question accurately. If the answer cannot be found in the context, politely state that you don't have that information and offer to connect them with support.

Knowledge Context:
{context_text}
"""

    reply = ""
    sources_meta = []
    for chunk in retrieved_chunks:
        source = db.query(KnowledgeSource).filter(KnowledgeSource.id == chunk.source_id).first()
        if source:
            sources_meta.append({"title": source.title, "type": source.source_type})

    if not settings.OPENAI_API_KEY:
        # Fallback simulation response when OpenAI key is not provided
        if retrieved_chunks:
            reply = f"Based on our knowledge base ({retrieved_chunks[0].content[:100]}...), here is what I found regarding '{chat_in.message}'."
        else:
            reply = f"{assistant.welcome_message} (Simulated RAG reply: I received your message: '{chat_in.message}')"
    else:
        try:
            response = openai.chat.completions.create(
                model=assistant.model_name or "gpt-4o",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": chat_in.message}
                ],
                temperature=assistant.temperature or 0.7
            )
            reply = response.choices[0].message.content
        except Exception as e:
            reply = f"AI Generation Error: {str(e)}"

    # 5. Persist assistant reply message
    assistant_msg = Message(
        id=str(uuid.uuid4()),
        conversation_id=conversation.id,
        role="assistant",
        content=reply,
        tokens_used=len(reply.split())
    )
    db.add(assistant_msg)
    db.commit()

    return ChatMessageResponse(
        reply=reply,
        sources=sources_meta,
        tokens_used=len(chat_in.message.split()) + len(reply.split())
    )
