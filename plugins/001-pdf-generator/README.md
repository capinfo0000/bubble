# 001 - PDF Generator (Action)

Bubble.io 向け **server-side Action プラグイン**。jsPDF を用いてワークフロー内で PDF を生成し、Bubble の File ストレージへアップロードして URL を返す。

- バージョン: `1.0.0`
- ターゲット: 海外マーケット（マーケットプレイス掲載文は `marketplace.md` を参照、英語）
- 対応文字: ラテン文字のみ（v1 制約）

## ファイル構成

| ファイル | 用途 |
|---|---|
| `action.server.js` | Plugin Editor に貼り付ける server-side action コード本体 |
| `fields.md` | Plugin Editor で登録する入出力 Field 定義 |
| `dependencies.md` | Plugin Editor で登録する npm 依存 |
| `marketplace.md` | マーケット掲載用の英語紹介文 |
| `CHANGELOG.md` | バージョン履歴 |

## Plugin Editor 登録手順

1. **新規プラグイン作成**: Bubble Plugin Editor で New Plugin → 名前を `PDF Generator` 等に。
2. **依存追加**: Shared タブ → Dependencies → `dependencies.md` に従い `jspdf@^2.5.0` を登録。
3. **Action 作成**: Actions タブ → Add a new action。
   - Name: `Generate PDF`
   - Action type: **Server side**
4. **Fields 登録**: `fields.md` の入力 Fields 表を見て、すべて手動登録。Field type / Default / Optional に注意。
5. **Return values 登録**: `fields.md` の出力 Return values 表に従って 3 個（`file_url` / `success` / `error`）を登録。Name は完全一致必須。
6. **コード貼り付け**: action.server.js の中身を Action のコード欄にそのまま貼る。
7. **Save** → **Test app** で workflow から呼び出してテスト。

## 動作確認チェックリスト

- [ ] `content` に複数段落の英文を入れて呼び出し → `success = yes`、`file_url` を開いて PDF が表示される。
- [ ] `paper_size = "xyz"` のような不正値を入れる → `a4` に fallback して成功。
- [ ] `orientation = "landscape"` で横向きの PDF が生成される。
- [ ] `font_size = 0` や負数 → 12pt に fallback して成功。
- [ ] 数ページ分の長文を入れる → 自動でページ送りされる（`addPage`）。
- [ ] `filename = "../foo/bar.pdf"` → 危険文字が `_` に置換され、Bubble にアップロード成功。
- [ ] `filename` 空 → `document.pdf` で保存される。
- [ ] `content` 空 → 空の PDF が生成されて URL が返る（エラーにしない）。

## 開発上の注意点（落とし穴）

1. `require('jspdf')` ではなく `const { jsPDF } = require('jspdf')`。jsPDF 2.x は named export。
2. `context.uploadContent` には **base64 純文字列** のみ渡す。`data:application/pdf;base64,...` プレフィックスは付けない。
3. `context.async` のコールバックは1度だけ呼ぶ（二重 callback 禁止）。
4. server-side action では `properties.bubble.list_length()` 等のイテレータは使えない。
5. 戻り値オブジェクトのキー名は Plugin Editor の Return values と完全一致させる（タイポすると Bubble 側で `null`）。
6. Bubble の server-side action はプランによってタイムアウト上限がある。極端に長い `content` はタイムアウトする可能性あり。
7. `splitTextToSize` はフォント / フォントサイズ設定後に呼ぶこと（幅計算がフォントに依存するため）。
8. Helvetica 標準フォントは Latin-1 のみ。日本語などが含まれると豆腐 (`□`) になる。v2 で Unicode フォント埋め込み対応予定。

## ロードマップ

- v2: Unicode フォント埋め込み（日本語含む多言語対応）
- v3: 画像挿入（`addImage`）
- v4: ヘッダ / フッタ / ページ番号
- v5: 簡易テーブル描画

## ライセンス

- 本プラグインのオリジナルコード: 未定（リポジトリ全体のライセンス方針に従う）
- 同梱依存: jsPDF (MIT License)。コード冒頭コメントと `marketplace.md` Credits に表記済み。
