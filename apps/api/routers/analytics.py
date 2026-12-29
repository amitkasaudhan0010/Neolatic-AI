from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from apps.api.core.database import get_db
from apps.api.models.models import Conversation, Message, Lead, KnowledgeSource

router = APIRouter(prefix="/api/v1/analytics", tags=["Analytics & Usage"])

@router.get("/overview")
def get_analytics_overview(organization_id: str, db: Session = Depends(get_db)):
    total_conversations = db.query(Conversation).filter(Conversation.organization_id == organization_id).count()
    active_conversations = db.query(Conversation).filter(Conversation.organization_id == organization_id, Conversation.status == "active").count()
    total_leads = db.query(Lead).filter(Lead.organization_id == organization_id).count()
    knowledge_documents = db.query(KnowledgeSource).filter(KnowledgeSource.organization_id == organization_id).count()
    
    # Calculate tokens used
    tokens_query = db.query(func.sum(Message.tokens_used))\
        .join(Conversation, Message.conversation_id == Conversation.id)\
        .filter(Conversation.organization_id == organization_id).scalar()
    
    total_tokens = tokens_query or 0

    return {
        "total_conversations": total_conversations,
        "active_conversations": active_conversations,
        "total_leads": total_leads,
        "knowledge_documents": knowledge_documents,
        "total_tokens_used": total_tokens,
        "estimated_cost": f"${round(total_tokens * 0.000002, 4)}"
    }
