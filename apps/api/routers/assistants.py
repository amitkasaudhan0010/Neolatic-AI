import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from apps.api.core.database import get_db
from apps.api.models.models import Assistant
from apps.api.schemas.assistant import AssistantCreate, AssistantResponse
from typing import List

router = APIRouter(prefix="/api/v1/assistants", tags=["Assistants"])

@router.post("", response_model=AssistantResponse)
def create_assistant(assistant_in: AssistantCreate, organization_id: str, db: Session = Depends(get_db)):
    assistant_id = str(uuid.uuid4())
    assistant = Assistant(
        id=assistant_id,
        organization_id=organization_id,
        name=assistant_in.name,
        description=assistant_in.description,
        model_name=assistant_in.model_name or "gpt-4o",
        system_prompt=assistant_in.system_prompt or "You are a helpful AI assistant.",
        personality_preset=assistant_in.personality_preset or "professional",
        temperature=assistant_in.temperature or 0.7,
        welcome_message=assistant_in.welcome_message or "Hello! How can I help you today?"
    )
    db.add(assistant)
    db.commit()
    db.refresh(assistant)
    return assistant

@router.get("", response_model=List[AssistantResponse])
def list_assistants(organization_id: str, db: Session = Depends(get_db)):
    assistants = db.query(Assistant).filter(Assistant.organization_id == organization_id).all()
    return assistants

@router.get("/{assistant_id}", response_model=AssistantResponse)
def get_assistant(assistant_id: str, db: Session = Depends(get_db)):
    assistant = db.query(Assistant).filter(Assistant.id == assistant_id).first()
    if not assistant:
        raise HTTPException(status_code=404, detail="Assistant not found")
    return assistant
