# Changelog

## v1.0.0 — 初版

- jsPDF (`^2.5.0`) ベースの server-side Action として PDF Generator を実装。
- 対応紙面: A4 / Letter / Legal。
- 対応向き: portrait / landscape。
- 段落ごとの自動折り返し (`splitTextToSize`) と複数ページ送り (`addPage`)。
- Bubble File ストレージへの自動アップロード (`context.uploadContent`) と URL 返却。
- 入力フィールドのバリデーション + 安全なフォールバック（不正値でも落ちない）。
- ファイル名の危険文字サニタイズ + `.pdf` 拡張子自動補完。
- 例外時は `success: false` で返却（ワークフローが分岐できるよう throw しない）。
- 制約: ラテン文字 (Helvetica) のみ。日本語等 Unicode は対象外。
