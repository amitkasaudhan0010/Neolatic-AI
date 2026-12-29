from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class MessageSchema(BaseModel):
    id: str
    conversation_id: str
    role: str
    content: str
    tokens_used: int
    created_at: datetime

    class Config:
        from_attributes = True

class ConversationSchema(BaseModel):
    id: str
    assistant_id: str
    organization_id: str
    visitor_id: str
    status: str
    user_email: Optional[str] = None
    user_name: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class ConversationDetailSchema(ConversationSchema):
    messages: List[MessageSchema] = []
