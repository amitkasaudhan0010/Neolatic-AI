from pydantic import BaseModel
from typing import Optional, Dict, Any

class OrganizationCreate(BaseModel):
    name: str
    slug: str
    logo_url: Optional[str] = None
    branding_config: Optional[Dict[str, Any]] = None

class OrganizationResponse(BaseModel):
    id: str
    name: str
    slug: str
    logo_url: Optional[str] = None
    subscription_tier: str

    class Config:
        from_attributes = True
