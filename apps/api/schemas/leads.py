from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import datetime

class LeadCreate(BaseModel):
    assistant_id: str
    email: str
    name: Optional[str] = None
    phone: Optional[str] = None
    custom_fields: Optional[Dict[str, Any]] = {}

class LeadResponse(BaseModel):
    id: str
    organization_id: str
    assistant_id: str
    email: str
    name: Optional[str] = None
    phone: Optional[str] = None
    custom_fields: Optional[Dict[str, Any]] = {}
    created_at: datetime

    class Config:
        from_attributes = True
