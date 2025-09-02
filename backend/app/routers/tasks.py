from typing import List

from app.database import get_db
from app.models.user import User
from app.schemas import TaskCreate, TaskResponse, TaskUpdate
from app.services.auth_service import get_current_user
from app.services.task_service import TaskService
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

router = APIRouter(prefix="/tasks", tags=["タスク管理"])


@router.post("/", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    task_data: TaskCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """新しいタスクを作成"""
    task_service = TaskService(db)
    return task_service.create_task(task_data, current_user)


@router.get("/", response_model=List[TaskResponse])
async def get_tasks(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """ユーザーのタスク一覧を取得"""
    task_service = TaskService(db)
    return task_service.get_user_tasks(current_user, skip, limit)


@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """特定のタスクを取得"""
    task_service = TaskService(db)
    return task_service.get_task_by_id(task_id, current_user)


@router.put("/{task_id}", response_model=TaskResponse)
async def update_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """タスクを更新"""
    task_service = TaskService(db)
    return task_service.update_task(task_id, task_update, current_user)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """タスクを削除"""
    task_service = TaskService(db)
    task_service.delete_task(task_id, current_user)


@router.patch("/{task_id}/progress", response_model=TaskResponse)
async def update_task_progress(
    task_id: int,
    progress: float = Query(..., ge=0.0, le=1.0),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """タスクの進捗を更新"""
    task_service = TaskService(db)
    return task_service.update_task_progress(task_id, progress, current_user)
