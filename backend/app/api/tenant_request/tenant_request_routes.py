from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db.session import get_db
from app.models.tenant_request import TenantRequest
from app.models.user import User
from app.core.security import get_current_user
from .tenant_request_schema import (
    TenantRequestCreate,
    TenantRequestResponse
)

router = APIRouter()




@router.post(
    "/requests",
    response_model=TenantRequestResponse,
    status_code=201
)
def create_tenant_request(
    data: TenantRequestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # Only tenant allowed
    if current_user.role != "tenant":
        raise HTTPException(
            status_code=403,
            detail="Only tenants can create requests"
        )

    new_request = TenantRequest(
        title=data.title,
        description=data.description,
        created_by_id=current_user.id
    )

    db.add(new_request)
    db.commit()
    db.refresh(new_request)

    return new_request



@router.get(
    "/requests",
    response_model=List[TenantRequestResponse]
)
def get_my_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return db.query(TenantRequest).filter(
        TenantRequest.created_by_id == current_user.id
    ).all()
