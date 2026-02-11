# CattleLog AI - 牛体登録アプリ

AIを活用して牛の血統書や登録証をスキャンし、データを自動登録するアプリケーションです。
Gemini APIを使用しており、様々な書式の書類から柔軟にデータを抽出できます。

## 使い方 (ローカル開発)

1. リポジトリをクローンします。
2. 依存関係をインストールします: `npm install`
3. 環境変数 `.env` を作成し、Google Gemini APIキーを設定します: `API_KEY=your_gemini_api_key`
4. 開発サーバーを起動します: `npm start`

## GitHub & Vercel へのアップロード手順

このアプリをインターネット上で誰でも使えるようにするには、Vercelへのデプロイがおすすめです。

### 1. GitHubへのアップロード
1. GitHubアカウントを作成し、新しいリポジトリを作成します（例: `cattle-log-ai`）。
2. ローカルのプロジェクトで以下のコマンドを実行します:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/cattle-log-ai.git
   git push -u origin main
   ```

### 2. Vercelへのデプロイ
1. [Vercel](https://vercel.com/) にアクセスし、GitHubアカウントでログインします。
2. "Add New..." -> "Project" をクリックします。
3. 先ほど作成したGitHubリポジトリ (`cattle-log-ai`) を選択し、"Import" をクリックします。
4. **Environment Variables (環境変数)** の設定項目を開きます。
   - Key: `API_KEY`
   - Value: (あなたのGemini APIキー)
   - "Add" をクリックして保存します。
5. "Deploy" ボタンをクリックします。

### iPhone (iOS) での注意点
- iPhoneのSafariでカメラ機能を使用するには、アプリが **HTTPS** で配信されている必要があります（Vercel等のホスティングサービスを使えば自動的にHTTPSになります）。
- ローカル環境（http://localhost）では、iOSのセキュリティ制限によりカメラが起動しない場合があります。その場合は「ファイルを選択」機能を使用してください。
