# Washoku at Home — セットアップ手順(完全無料)

日本食レシピサイトの雛形です。Astro(静的サイト)+ GitHub + Cloudflare Pages で、費用ゼロで公開できます。

## 全体の流れ

1. GitHub アカウントを作る
2. このフォルダを GitHub リポジトリにする
3. Cloudflare アカウントを作る
4. Cloudflare Pages に GitHub リポジトリを接続する
5. 以後、レシピ(Markdown)を GitHub に追加するだけで自動公開

## 1. GitHub

1. https://github.com でアカウント作成(無料)
2. 右上「+」→「New repository」→ 名前は `washoku-site` など、Public を選んで作成
3. このフォルダの中身をアップロードします。
   - 簡単な方法: リポジトリ画面の「uploading an existing file」で、このフォルダ内のファイルをドラッグ&ドロップ(`node_modules` と `dist` は不要です)
   - Git が使える場合: 次のコマンドでも可能です。

```
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/あなたのID/washoku-site.git
git push -u origin main
```

## 2. Cloudflare

1. https://dash.cloudflare.com/sign-up でアカウント作成(無料。クレジットカード不要)
2. 左メニュー「Workers & Pages」→「Create」→「Pages」→「Connect to Git」
3. GitHub と連携し、`washoku-site` リポジトリを選択
4. ビルド設定は次のとおりにします。
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - 環境変数 `NODE_VERSION` = `22`(Environment variables に追加)
5. 「Save and Deploy」→ 1〜2分で `https://プロジェクト名.pages.dev` が公開されます

※ 画面の表記は Cloudflare 側の更新で変わることがあります。見つからない場合は「Pages」「Connect to Git」を目印に探してください。

## 3. 公開後にやること

- `astro.config.mjs` の `site` を、実際に発行された URL に書き換えてコミット(canonical URL に使われます)
- 動作確認ができたら、`src/content/recipes/miso-soup.md` のサンプルを自分のレシピに置き換える

## レシピの追加方法

`src/content/recipes/` に Markdown ファイルを1つ追加するだけです。`miso-soup.md` をコピーして書き換えてください。

- `draft: true` を付けると、公開されず下書きになります
- 材料・手順・代替品・アレルゲンは、上部の YAML 部分に書きます
- Google 検索用のレシピ構造化データ(JSON-LD)は自動で生成されます

## ローカルで確認したい場合(任意)

Node.js 22 を入れて、次のコマンドを実行します。

```
npm install
npm run dev
```

ブラウザで http://localhost:4321 を開くと確認できます。

## 費用について

- GitHub(Public リポジトリ)・Cloudflare Pages の基本機能は無料です
- `*.pages.dev` のドメインなら追加費用はありません
- 独自ドメインを取る場合のみ、年間1,000〜2,000円程度がかかります(任意)

## 次の段階(別途ご相談ください)

- 多言語対応(英語以外の言語)
- Bluesky への自動投稿(GitHub Actions)
- Cloudflare Web Analytics / Search Console の設定
