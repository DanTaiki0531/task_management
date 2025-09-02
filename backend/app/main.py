from app.database import Base, engine
from app.routers import auth_router, goals_router, tasks_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# データベーステーブルを作成
Base.metadata.create_all(bind=engine)

# FastAPIアプリケーションを作成
app = FastAPI(
    title="Focus Flow API",
    description="描くように計画し、集中と達成をサポートするパーソナル・プロジェクトマネージャー",
    version="1.0.0",
)

# CORS設定
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # フロントエンドのURL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ルーターを登録
app.include_router(auth_router)
app.include_router(tasks_router)
app.include_router(goals_router)


@app.get("/")
async def root():
    """ルートエンドポイント"""
    return {
        "message": "Focus Flow API へようこそ！",
        "description": "描くように計画し、集中と達成をサポートするパーソナル・プロジェクトマネージャー",
        "version": "1.0.0",
    }


@app.get("/health")
async def health_check():
    """ヘルスチェックエンドポイント"""
    return {"status": "healthy"}
