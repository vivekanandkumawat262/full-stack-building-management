from pydantic import BaseModel
from typing import Optional

class TenantRequestCreate(BaseModel):
    title: str
    description: Optional[str] = None


class TenantRequestResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]

    class Config:
        from_attributes = True
