from app.database import get_db
from app.models.user import User
from app.utils.auth import get_password_hash, verify_password, verify_token
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

security = HTTPBearer()


class AuthService:
    def __init__(self, db: Session):
        self.db = db

    def create_user(self, email: str, password: str) -> User:
        """新しいユーザーを作成"""
        # メールアドレスの重複チェック
        existing_user = self.db.query(User).filter(User.email == email).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="このメールアドレスは既に登録されています",
            )

        # ハッシュ化されたパスワードでユーザーを作成
        hashed_password = get_password_hash(password)
        db_user = User(email=email, hashed_password=hashed_password)
        self.db.add(db_user)
        self.db.commit()
        self.db.refresh(db_user)
        return db_user

    def authenticate_user(self, email: str, password: str) -> User:
        """ユーザー認証"""
        user = self.db.query(User).filter(User.email == email).first()
        if not user or not verify_password(password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="メールアドレスまたはパスワードが間違っています",
            )
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail="アカウントが無効です"
            )
        return user

    def get_user_by_email(self, email: str) -> User:
        """メールアドレスでユーザーを取得"""
        user = self.db.query(User).filter(User.email == email).first()
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="ユーザーが見つかりません"
            )
        return user


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db),
) -> User:
    """現在のユーザーを取得（JWTトークンから）"""
    token = credentials.credentials
    payload = verify_token(token)
    email = payload.get("sub")

    auth_service = AuthService(db)
    user = auth_service.get_user_by_email(email)
    return user
