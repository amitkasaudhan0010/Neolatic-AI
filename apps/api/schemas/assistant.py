from pydantic import BaseModel
from typing import Optional

class AssistantCreate(BaseModel):
    name: str
    description: Optional[str] = None
    model_name: Optional[str] = "gpt-4o"
    system_prompt: Optional[str] = "You are a helpful AI assistant."
    personality_preset: Optional[str] = "professional"
    temperature: Optional[float] = 0.7
    welcome_message: Optional[str] = "Hello! How can I help you today?"

class AssistantResponse(BaseModel):
    id: str
    organization_id: str
    name: str
    description: Optional[str] = None
    model_name: str
    system_prompt: str
    personality_preset: str
    temperature: float
    welcome_message: str
    is_active: bool

    class Config:
        from_attributes = True
