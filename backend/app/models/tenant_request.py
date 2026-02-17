
from sqlalchemy import Column, Integer, String, ForeignKey, Date
from sqlalchemy.orm import relationship
from app.db.database import Base


class TenantRequest(Base):
    __tablename__ = "tenantrequest"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String)
    status = Column(String, default="open")
    created_by_id = Column(Integer,ForeignKey("users.id"),nullable=False)
    
    created_by = relationship("User",back_populates="created_requests")