from typing import List, Optional

from app.models.task import Task
from app.models.user import User
from app.schemas import TaskCreate, TaskUpdate
from fastapi import HTTPException, status
from sqlalchemy.orm import Session


class TaskService:
    def __init__(self, db: Session):
        self.db = db

    def create_task(self, task_data: TaskCreate, user: User) -> Task:
        """新しいタスクを作成"""
        db_task = Task(
            title=task_data.title,
            description=task_data.description,
            start_time=task_data.start_time,
            end_time=task_data.end_time,
            priority=task_data.priority,
            goal_id=task_data.goal_id,
            owner_id=user.id,
        )
        self.db.add(db_task)
        self.db.commit()
        self.db.refresh(db_task)
        return db_task

    def get_user_tasks(self, user: User, skip: int = 0, limit: int = 100) -> List[Task]:
        """ユーザーのタスク一覧を取得"""
        return (
            self.db.query(Task)
            .filter(Task.owner_id == user.id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    def get_task_by_id(self, task_id: int, user: User) -> Task:
        """IDでタスクを取得（ユーザー所有のもののみ）"""
        task = (
            self.db.query(Task)
            .filter(Task.id == task_id, Task.owner_id == user.id)
            .first()
        )

        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="タスクが見つかりません"
            )
        return task

    def update_task(self, task_id: int, task_update: TaskUpdate, user: User) -> Task:
        """タスクを更新"""
        task = self.get_task_by_id(task_id, user)

        update_data = task_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(task, field, value)

        self.db.commit()
        self.db.refresh(task)
        return task

    def delete_task(self, task_id: int, user: User) -> bool:
        """タスクを削除"""
        task = self.get_task_by_id(task_id, user)
        self.db.delete(task)
        self.db.commit()
        return True

    def update_task_progress(self, task_id: int, progress: float, user: User) -> Task:
        """タスクの進捗を更新"""
        if not 0.0 <= progress <= 1.0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="進捗は0.0から1.0の間で指定してください",
            )

        task = self.get_task_by_id(task_id, user)
        task.progress = progress

        # 進捗が100%の場合、完了状態にする
        if progress == 1.0:
            task.is_completed = True
        elif task.is_completed and progress < 1.0:
            task.is_completed = False

        self.db.commit()
        self.db.refresh(task)
        return task
