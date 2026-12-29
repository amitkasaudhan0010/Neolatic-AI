from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from apps.api.core.database import get_db
from apps.api.models.models import Conversation, Message
from apps.api.schemas.conversations import ConversationSchema, ConversationDetailSchema
from typing import List

router = APIRouter(prefix="/api/v1/conversations", tags=["Conversation Inbox"])

@router.get("", response_model=List[ConversationSchema])
def list_conversations(organization_id: str, db: Session = Depends(get_db)):
    return db.query(Conversation).filter(Conversation.organization_id == organization_id).order_by(Conversation.updated_at.desc()).all()

@router.get("/{conversation_id}", response_model=ConversationDetailSchema)
def get_conversation_thread(conversation_id: str, db: Session = Depends(get_db)):
    conv = db.query(Conversation).filter(Conversation.id == conversation_id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found")
    
    messages = db.query(Message).filter(Message.conversation_id == conversation_id).order_by(Message.created_at.asc()).all()
    
    return ConversationDetailSchema(
        id=conv.id,
        assistant_id=conv.assistant_id,
        organization_id=conv.organization_id,
        visitor_id=conv.visitor_id,
        status=conv.status,
        user_email=conv.user_email,
        user_name=conv.user_name,
        created_at=conv.created_at,
        updated_at=conv.updated_at,
        messages=messages
    )

@router.patch("/{conversation_id}/status")
def update_conversation_status(conversation_id: str, status_value: str, db: Session = Depends(get_db)):
    conv = db.query(Conversation).filter(Conversation.id == conversation_id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found")
    conv.status = status_value
    db.commit()
    return {"id": conversation_id, "status": status_value}
