# TORIHADA研修用LP

## プロジェクト概要
TORIHADAの社内研修用ランディングページ。
静的HTMLサイトとして構築し、GitHub Pagesでホスティングする。

## 技術スタック
- HTML5
- CSS3
- JavaScript（Vanilla JS、フレームワークなし）

## デプロイ
- **ホスティング:** GitHub Pages
- **ブランチ:** `gh-pages` または `main` の `/docs` フォルダ
- `.env` ファイルは使用しない（完全静的サイト）

## コーディングルール

### 共通
- コメントは日本語で記述する
- インデントはスペース2つ
- 文字コードはUTF-8

### HTML
- セマンティックなタグを使用する（`<section>`, `<article>`, `<nav>` 等）
- `alt` 属性は必ず記述する

### CSS
- レスポンシブ対応必須（モバイルファーストで記述）
- ブレークポイント: SP `〜767px` / TB `768px〜1023px` / PC `1024px〜`
- カスタムプロパティ（CSS変数）をカラー・フォントサイズに使用する

### JavaScript
- `const` / `let` を使用し `var` は使わない
- DOM操作は `DOMContentLoaded` 以降に行う

## ファイル構成
```
training-exercise/
├── CLAUDE.md
├── index.html        # メインページ
├── css/
│   └── style.css     # スタイルシート
├── js/
│   └── main.js       # メインスクリプト
└── assets/
    └── images/       # 画像ファイル
```
