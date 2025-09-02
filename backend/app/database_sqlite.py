import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

load_dotenv()

# SQLiteを使用（テスト用）
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./focus_flow.db")

# PostgreSQLの場合はこちら
# DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://focus_user:focus_password@localhost:5432/focus_flow_db")

if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
else:
    engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
