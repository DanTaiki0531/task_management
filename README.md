# Focus Flow

Focus Flow は「描くように計画し、集中と達成をサポートする、あなたのためのパーソナル・プロジェクトマネージャー」です。

## 🌟 コンセプト

直感的なタスク管理とゴール設定により、ユーザーが集中して目標達成できるように支援するWebアプリケーションです。

## ✨ 主要機能

### 1. ユーザー認証機能
- **安全な登録・ログイン**: JWT認証による安全なユーザー管理
- **セッション管理**: 自動ログアウト機能とセキュアなトークン管理

### 2. タスク管理機能
- **直感的なタスク作成**: シンプルで使いやすいインターフェース
- **進捗バーによる視覚的管理**: スライド式進捗バーで達成感を実感
- **優先度設定**: 高・中・低の3段階で重要度を管理
- **期間設定**: 開始時間と終了時間の設定が可能
- **ゴール連携**: 大きな目標とタスクを関連付け

### 3. ゴール管理機能
- **目標設定**: 長期的な目標を設定し、進捗を追跡
- **期限管理**: 目標達成期限の設定
- **タスクとの連携**: ゴールに関連するタスクの整理

## 🛠 技術スタック

### バックエンド
- **Python 3.11** - プログラミング言語
- **FastAPI** - 高性能なWebフレームワーク
- **SQLAlchemy** - ORM（Object-Relational Mapping）
- **PostgreSQL** - リレーショナルデータベース
- **JWT** - JSON Web Token認証
- **BCrypt** - パスワードハッシュ化

### フロントエンド
- **React 18** - UIライブラリ
- **React Router** - クライアントサイドルーティング
- **Axios** - HTTP クライアント
- **Tailwind CSS** - ユーティリティファーストCSSフレームワーク
- **date-fns** - 日付操作ライブラリ

### インフラ・開発環境
- **Docker** - コンテナ化
- **Docker Compose** - マルチコンテナアプリケーション管理

## 🚀 セットアップ・起動方法

### 前提条件
- Docker
- Docker Compose

### 1. リポジトリのクローン
```bash
git clone <repository-url>
cd task_management
```

### 2. 環境変数の設定（オプション）
デフォルト設定で動作しますが、必要に応じて `docker-compose.yml` の環境変数を変更してください。

### 3. アプリケーションの起動
```bash
docker-compose up --build
```

### 4. アクセス
- **フロントエンド**: http://localhost:3000
- **バックエンドAPI**: http://localhost:8000
- **API ドキュメント**: http://localhost:8000/docs

## 📖 使い方

### 1. ユーザー登録・ログイン
1. ブラウザで http://localhost:3000 にアクセス
2. 「アカウントをお持ちでない方はこちら」をクリックして新規登録
3. メールアドレスとパスワードを入力して登録
4. 自動的にログインされ、ダッシュボードに移動

### 2. ゴールの作成
1. ダッシュボードで「ゴール管理」タブをクリック
2. 「新しいゴールを作成」ボタンをクリック
3. ゴール名、説明、目標期限を入力
4. 「作成」ボタンをクリック

### 3. タスクの作成と管理
1. 「タスク管理」タブをクリック
2. 「新しいタスクを作成」ボタンをクリック
3. タスクの詳細を入力：
   - タスク名（必須）
   - 説明
   - 開始・終了時間
   - 優先度
   - 関連ゴール
4. 「作成」ボタンをクリック

### 4. 進捗の更新
1. タスク一覧で進捗バーをスライド
2. 自動的に進捗が保存される
3. 100%に達すると自動的に完了状態になる

## 🗂 プロジェクト構造

```
task_management/
├── backend/                 # バックエンド（FastAPI）
│   ├── app/
│   │   ├── models/         # データベースモデル
│   │   ├── routers/        # APIルーター
│   │   ├── services/       # ビジネスロジック
│   │   ├── utils/          # ユーティリティ関数
│   │   ├── database.py     # データベース設定
│   │   ├── schemas.py      # Pydanticスキーma
│   │   └── main.py         # メインアプリケーション
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/               # フロントエンド（React）
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reactコンポーネント
│   │   ├── pages/          # ページコンポーネント
│   │   ├── services/       # API通信サービス
│   │   └── utils/          # ユーティリティ関数
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Docker Compose設定
└── README.md
```

## 🔧 開発者向け情報

### バックエンドAPI仕様
- **認証エンドポイント**: `/auth/*`
- **タスク管理**: `/tasks/*`
- **ゴール管理**: `/goals/*`
- **APIドキュメント**: http://localhost:8000/docs (Swagger UI)

### データベーススキーマ
- **users**: ユーザー情報
- **tasks**: タスク情報
- **goals**: ゴール情報

### セキュリティ
- パスワードはBCryptでハッシュ化
- JWT トークンによる認証
- CORS設定済み

## 🐛 トラブルシューティング

### よくある問題

#### ポートが既に使用されている
```bash
# 使用中のポートを確認
netstat -an | findstr :3000
netstat -an | findstr :8000

# Dockerコンテナを停止
docker-compose down
```

#### データベース接続エラー
```bash
# コンテナを完全にクリーンアップ
docker-compose down -v
docker-compose up --build
```

#### フロントエンドのビルドエラー
```bash
# node_modulesをクリア
docker-compose down
docker-compose build --no-cache frontend
docker-compose up
```

## 🤝 コントリビューション

1. このリポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📝 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 🚀 今後の予定機能

- [ ] ドラッグ&ドロップによる直感的なタスク作成
- [ ] カレンダービューでの時間軸表示
- [ ] ヒートマップによる作業パターン可視化
- [ ] フォーカスモード（今日・今週のハイライト表示）
- [ ] タスクの自動レイアウト調整
- [ ] モバイル対応の向上
- [ ] チーム機能
- [ ] 通知機能

---

Focus Flow で、より効率的で達成感のあるタスク管理を始めましょう！ 🎯