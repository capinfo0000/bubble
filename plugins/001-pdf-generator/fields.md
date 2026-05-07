# Plugin Editor 登録項目

Bubble Plugin Editor の Action 設定画面で、以下を手動登録する。

## 入力 Fields

| Name | Caption | Type | Default | Optional |
|---|---|---|---|---|
| `title` | PDF Title (metadata) | text | (empty) | yes |
| `filename` | File name | text | `document.pdf` | yes |
| `paper_size` | Paper size (a4 / letter / legal) | text | `a4` | yes |
| `orientation` | Orientation (portrait / landscape) | text | `portrait` | yes |
| `content` | Body content | text (long) | (empty) | yes |
| `font_size` | Font size (pt) | number | 12 | yes |
| `margin_mm` | Margin (mm) | number | 20 | yes |

注意:
- Bubble の Field Type は `text` / `number` / `boolean` / `date` / `file` / `image` などから選ぶ。`content` は長文を想定するため `long text`（複数行入力）を選択。
- Caption は Bubble エディタ上の表示名。海外ユーザー向けなので英語で統一。

## 出力 Return values

| Name | Type |
|---|---|
| `file_url` | text |
| `success` | yes/no (boolean) |
| `error` | text |

注意:
- Return values の Name は action.server.js の `return { ... }` のキーと完全一致させる（タイポすると Bubble 側で取得不能）。

## バリデーション挙動（コード側で吸収）

| Field | 不正値時の挙動 |
|---|---|
| `paper_size` | allowlist (`a4` / `letter` / `legal`) 外なら `a4` に fallback |
| `orientation` | allowlist (`portrait` / `landscape`) 外なら `portrait` に fallback |
| `font_size` | 0 以下 / NaN / 非数値 → 12 |
| `margin_mm` | 負数 / NaN / 非数値 → 20 |
| `filename` | 空 → `document.pdf`、危険文字 (`/[^\w.\-]/g`) は `_`、`.pdf` 拡張子なければ自動付与 |
| `content` | 空でも空 PDF を生成して URL を返す |
| `title` | 空なら setProperties を呼ばない |
