# touryu-sm（BAR TOURYU）

大人の隠れ家バーをコンセプトにした、S/M・Dom/Sub 深層特性分析 Web アプリです。  
日常シチュエーション 5 問の回答をもとに、Cloudflare Workers AI（`@cf/google/gemma-4-26b-a4b-it`）を 1 回だけ呼び出して分析し、LUNA 風の方眼紙 2 次元象限マップと 4 軸パラメーターを生成します。

## 技術構成

- **フロントエンド**: ビルド不要の静的 HTML / CSS / Vanilla JS（`index.html`, `style.css`, `app.js`）
- **バックエンド**: Cloudflare Pages Functions（`functions/api/diagnose.js`）
- **AI 推論**: Cloudflare Workers AI（バインディング名 `AI` / モデル `@cf/google/gemma-4-26b-a4b-it`）
- **Neurons 無料枠対策**:
  - 5 問の提示と UI 進行はすべてフロントエンドで固定処理
  - 5 問回答完了時に `/api/diagnose` を 1 回だけ呼び出す設計
  - 無料枠上限到達（Error 1027 等）やエラー時は、バーのマスター風の満員メッセージ（「本日のカウンセリングは満員です（翌朝9時にリセットされます）」）を表示

## ローカルでの動作確認

Cloudflare の `wrangler` を利用してローカル確認できます（Workers AI の実行には Cloudflare ログインが必要です）。

```bash
npx wrangler login
npx wrangler pages dev .
```

静的画面の表示だけを確認したい場合は、任意のローカル HTTP サーバーでも表示可能です（`/api/diagnose` は Pages Functions 環境で動作します）。

## Cloudflare Pages デプロイ・バインディング設定手順

1. **Cloudflare Pages プロジェクトの作成**
   - Cloudflare ダッシュボード → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
   - GitHub リポジトリ `TouryuTamane/touryu-sm` を選択
   - ビルド設定:
     - **Framework preset**: `None`
     - **Build command**: （空欄）
     - **Build output directory**: `.`（または空欄のままルート）
   - **Save and Deploy** をクリック

2. **Workers AI バインディングの設定（重要）**
   - デプロイ後、対象 Pages プロジェクトの **Settings** → **Bindings**（または **Functions** → **Bindings**）を開く
   - **Add** → **Workers AI** を選択
   - **Variable name** に `AI` を入力して保存（Production / Preview 両方に設定推奨）
   - 設定後、再デプロイ（**Deployments** → 最新のデプロイから **Retry deployment**）すると `/api/diagnose` から `env.AI` が利用可能になります

3. **無料枠について**
   - Cloudflare Workers AI の無料枠は 1 日あたり 10,000 Neurons で、毎日 UTC 0:00（日本時間 翌朝 9:00）にリセットされます。
