from datetime import timedelta

from app.database import get_db
from app.models.user import User
from app.schemas import Token, UserCreate, UserResponse
from app.services.auth_service import AuthService, get_current_user
from app.utils.auth import ACCESS_TOKEN_EXPIRE_MINUTES, create_access_token
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

router = APIRouter(prefix="/auth", tags=["認証"])


@router.post(
    "/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED
)
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    """ユーザー登録"""
    auth_service = AuthService(db)
    user = auth_service.create_user(user_data.email, user_data.password)
    return user


@router.post("/login", response_model=Token)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)
):
    """ユーザーログイン"""
    auth_service = AuthService(db)
    user = auth_service.authenticate_user(form_data.username, form_data.password)

    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )

    return {"access_token": access_token, "token_type": "bearer"}


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """現在のユーザー情報を取得"""
    return current_user
