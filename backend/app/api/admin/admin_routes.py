from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.orm import selectinload
from typing import List

from app.db.session import get_db
from app.models.user import User
from app.models.project import Project
from app.models.task import Task
from app.models.tenant_request import TenantRequest

 
from app.core.security import get_current_user
from app.api.admin.admin_schema import AdminUserResponse

router = APIRouter()



@router.get("/users", response_model=list[AdminUserResponse])
def get_all_users(
    admin: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    users = (
        db.query(User)
        .options(
            selectinload(User.projects).selectinload(Project.tasks),
            selectinload(User.assigned_tasks).selectinload(Task.project)
        )
        .all()
    )
    return users


@router.get("/requests")
def get_all_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(status_code=403)

    return db.query(TenantRequest).order_by(
        TenantRequest.id.desc()
    ).all()




@router.post("/requests/{request_id}/convert")
def convert_request_to_task(
    request_id: int,
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # ✅ Admin only
    if current_user.role != "admin":
        raise HTTPException(status_code=403)

    # ✅ Get request
    tenant_request = db.query(TenantRequest).filter(
        TenantRequest.id == request_id
    ).first()

    if not tenant_request:
        raise HTTPException(status_code=404, detail="Request not found")

    # ✅ Prevent double conversion
    if tenant_request.status == "converted":
        raise HTTPException(
            status_code=400,
            detail="Request already converted"
        )

    # ✅ Validate project
    project = db.query(Project).filter(
        Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    # ✅ Create task
    task = Task(
        title=tenant_request.title,
        description=tenant_request.description,
        status="open",
        priority="medium",
        project_id=project.id,
        created_by_id=current_user.id
    )

    db.add(task)

    # ✅ mark request processed
    tenant_request.status = "converted"

    db.commit()
    db.refresh(task)

    return {
        "message": "Task created from request",
        "task_id": task.id
    }
