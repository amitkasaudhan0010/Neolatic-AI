import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from apps.api.core.database import get_db
from apps.api.models.models import Organization, OrganizationMember
from apps.api.schemas.organization import OrganizationCreate, OrganizationResponse
from typing import List

router = APIRouter(prefix="/api/v1/organizations", tags=["Organizations"])

@router.post("", response_model=OrganizationResponse)
def create_organization(org_in: OrganizationCreate, user_id: str, db: Session = Depends(get_db)):
    existing = db.query(Organization).filter(Organization.slug == org_in.slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Organization slug already taken")
    
    org_id = str(uuid.uuid4())
    org = Organization(
        id=org_id,
        name=org_in.name,
        slug=org_in.slug,
        logo_url=org_in.logo_url,
        branding_config=org_in.branding_config or {},
        subscription_tier="free"
    )
    db.add(org)
    
    # Add creator as owner
    member_id = str(uuid.uuid4())
    member = OrganizationMember(
        id=member_id,
        organization_id=org_id,
        user_id=user_id,
        role="owner"
    )
    db.add(member)
    
    db.commit()
    db.refresh(org)
    return org

@router.get("", response_model=List[OrganizationResponse])
def list_organizations(db: Session = Depends(get_db)):
    return db.query(Organization).all()
