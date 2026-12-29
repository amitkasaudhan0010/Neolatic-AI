import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from apps.api.core.database import get_db
from apps.api.models.models import Lead, Assistant
from apps.api.schemas.leads import LeadCreate, LeadResponse
from typing import List

router = APIRouter(prefix="/api/v1/leads", tags=["Lead Generation"])

@router.post("", response_model=LeadResponse)
def capture_lead(lead_in: LeadCreate, db: Session = Depends(get_db)):
    assistant = db.query(Assistant).filter(Assistant.id == lead_in.assistant_id).first()
    if not assistant:
        raise HTTPException(status_code=404, detail="Assistant not found")
    
    lead_id = str(uuid.uuid4())
    lead = Lead(
        id=lead_id,
        organization_id=assistant.organization_id,
        assistant_id=lead_in.assistant_id,
        email=lead_in.email,
        name=lead_in.name,
        phone=lead_in.phone,
        custom_fields=lead_in.custom_fields or {}
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return lead

@router.get("", response_model=List[LeadResponse])
def list_leads(organization_id: str, db: Session = Depends(get_db)):
    return db.query(Lead).filter(Lead.organization_id == organization_id).order_by(Lead.created_at.desc()).all()
