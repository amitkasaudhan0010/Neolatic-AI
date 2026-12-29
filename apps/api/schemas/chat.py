from pydantic import BaseModel
from typing import Optional, List, Dict, Any

class ChatMessageRequest(BaseModel):
    assistant_id: str
    message: str
    conversation_id: Optional[str] = None

class ChatMessageResponse(BaseModel):
    reply: str
    sources: List[Dict[str, Any]] = []
    tokens_used: int
