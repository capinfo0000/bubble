# npm 依存

Bubble Plugin Editor の **Shared / Dependencies → Add an npm dependency** で以下を登録する。

| Package | Version | License |
|---|---|---|
| `jspdf` | `^2.5.0` | MIT |

## 登録手順

1. Plugin Editor 左サイドバーから対象プラグインを開く。
2. **Shared** タブ → **Dependencies** セクションへ。
3. **Add an npm dependency** をクリック。
4. Package name に `jspdf`、Version に `^2.5.0` を入力。
5. Save。

## 補足

- `jspdf` は Node 環境でも動作する（DOM 不要）。server-side action での利用が前提。
- 同梱の `html2canvas` / `canvg` は v1 では使用しないが、jsPDF が依存として持っている。これらも MIT。
- v1 で利用する API は `jsPDF` constructor / `setProperties` / `setFont` / `setFontSize` / `splitTextToSize` / `addPage` / `text` / `output('arraybuffer')` / `internal.pageSize.{getWidth,getHeight}` のみ。
- ロード方法は `const { jsPDF } = require('jspdf');`（デフォルトエクスポートではなく named export）。

## ライセンス表記

jsPDF は MIT License のため、頒布物に著作権表示と許諾文を含める必要がある。本プラグインでは:

- `action.server.js` 冒頭コメントに表記済み。
- `marketplace.md` の Credits セクションに表記。
