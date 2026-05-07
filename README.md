# Bubble プラグイン開発プロジェクト

[Bubble.io](https://bubble.io) 向けプラグインを共同開発し、売上を分配するプロジェクトの作業リポジトリ。

## 概要

| 項目 | 内容 |
|---|---|
| 契約形態 | レベニューシェア（共同運用） |
| 自分の役割 | JavaScript コード開発 + Bubble への登録・公開 |
| パートナー | NoCode Monster さん（Bubble コントリビューター、日本拠点） |

## パートナー実績（NoCode Monster）

- 登録日: 2024年11月21日
- 公開プラグイン数: 10個
- ★5.0 評価: 3つ
- 価格帯: $3〜$10（無料1個）
- 得意分野: 画像処理 / DOM操作 / WordPress連携 / Web標準API系

## 想定するプラグイン種別

| 種類 | 内容 |
|---|---|
| Element プラグイン | UI部品（ボタン、入力、Canvas など） |
| Action プラグイン | ワークフロー実行用ロジック |
| API Connector | 外部APIとの接続 |

## Bubble 開発の主なお作法

- `instance.data` / `instance.publishState()` / `instance.triggerEvent()`
- Element の3関数: `initialize` / `update` / `preview`
- Shared headers で外部ライブラリを `<script>` 読み込み
- リスト型は `properties.bubble.list_length()` などの専用イテレータ
- npm 不可、CDN経由か直接貼り付け

## 売れ筋カテゴリ（参考）

決済系 / 認証系 / AI連携 / ファイル処理 / 可視化 / 地図系 / エディタ系

## 運用フロー

1. お題決定（共同で相談）
2. JavaScript コードを作成
3. 共有 Bubble アカウントの Plugin Editor に貼り付け
4. テスト → マーケットプレイス公開
5. 売上分配
6. コードは個人ポートフォリオに蓄積

## リポジトリ構成（予定）

```
.
├── README.md
├── PROJECT_SUMMARY.md
├── _template/        プラグイン雛形
├── plugins/
│   └── 001-xxx/
│       ├── code.js
│       ├── headers.html
│       └── README.md  貼り付け手順
├── snippets/         使い回しコード
├── learnings/        Bubble運用メモ
└── ideas/            次のネタ帳
```

## 対応可能領域

- Element / Action プラグイン全般
- Canvas / 画像処理（WEBP変換、Fabric描画）
- DOM操作（ドラッグ、ホバー、コンテキストメニュー）
- 外部API連携（WordPress、REST API全般）
- Web標準API（Share、Clipboard、File、IntersectionObserver）
- AI連携（ChatGPT、Claude API、画像生成系）
- 決済（Stripe）

## Plugins

| # | Name | Type | Status |
|---|---|---|---|
| 001 | [PDF Generator](plugins/001-pdf-generator/) | Server-side Action | v1.0.0 |
