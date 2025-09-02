from typing import List

from app.database import get_db
from app.models.user import User
from app.schemas import GoalCreate, GoalResponse, GoalUpdate
from app.services.auth_service import get_current_user
from app.services.goal_service import GoalService
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

router = APIRouter(prefix="/goals", tags=["ゴール管理"])


@router.post("/", response_model=GoalResponse, status_code=status.HTTP_201_CREATED)
async def create_goal(
    goal_data: GoalCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """新しいゴールを作成"""
    goal_service = GoalService(db)
    return goal_service.create_goal(goal_data, current_user)


@router.get("/", response_model=List[GoalResponse])
async def get_goals(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """ユーザーのゴール一覧を取得"""
    goal_service = GoalService(db)
    return goal_service.get_user_goals(current_user, skip, limit)


@router.get("/{goal_id}", response_model=GoalResponse)
async def get_goal(
    goal_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """特定のゴールを取得"""
    goal_service = GoalService(db)
    return goal_service.get_goal_by_id(goal_id, current_user)


@router.put("/{goal_id}", response_model=GoalResponse)
async def update_goal(
    goal_id: int,
    goal_update: GoalUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """ゴールを更新"""
    goal_service = GoalService(db)
    return goal_service.update_goal(goal_id, goal_update, current_user)


@router.delete("/{goal_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_goal(
    goal_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """ゴールを削除"""
    goal_service = GoalService(db)
    goal_service.delete_goal(goal_id, current_user)
