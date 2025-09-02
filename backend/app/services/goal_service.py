from typing import List

from app.models.goal import Goal
from app.models.user import User
from app.schemas import GoalCreate, GoalUpdate
from fastapi import HTTPException, status
from sqlalchemy.orm import Session


class GoalService:
    def __init__(self, db: Session):
        self.db = db

    def create_goal(self, goal_data: GoalCreate, user: User) -> Goal:
        """新しいゴールを作成"""
        db_goal = Goal(
            title=goal_data.title,
            description=goal_data.description,
            target_date=goal_data.target_date,
            owner_id=user.id,
        )
        self.db.add(db_goal)
        self.db.commit()
        self.db.refresh(db_goal)
        return db_goal

    def get_user_goals(self, user: User, skip: int = 0, limit: int = 100) -> List[Goal]:
        """ユーザーのゴール一覧を取得"""
        return (
            self.db.query(Goal)
            .filter(Goal.owner_id == user.id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    def get_goal_by_id(self, goal_id: int, user: User) -> Goal:
        """IDでゴールを取得（ユーザー所有のもののみ）"""
        goal = (
            self.db.query(Goal)
            .filter(Goal.id == goal_id, Goal.owner_id == user.id)
            .first()
        )

        if not goal:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="ゴールが見つかりません"
            )
        return goal

    def update_goal(self, goal_id: int, goal_update: GoalUpdate, user: User) -> Goal:
        """ゴールを更新"""
        goal = self.get_goal_by_id(goal_id, user)

        update_data = goal_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(goal, field, value)

        self.db.commit()
        self.db.refresh(goal)
        return goal

    def delete_goal(self, goal_id: int, user: User) -> bool:
        """ゴールを削除"""
        goal = self.get_goal_by_id(goal_id, user)
        self.db.delete(goal)
        self.db.commit()
        return True
