# PDF Generator (Action)

> Generate PDF files from text in your Bubble workflow.

## What it does

PDF Generator is a server-side action that turns plain text and your dynamic data into a downloadable PDF file, uploads it to your Bubble file storage, and returns the file URL — all in a single workflow step. No external services, no API keys.

## Features

- Standard paper sizes: **A4**, **Letter**, **Legal**
- Both **portrait** and **landscape** orientations
- Configurable **font size** and **margins**
- **Automatic line wrapping** that respects your page width
- **Multi-page output** when content exceeds one page
- Returns a **Bubble file URL** ready to display, download, or attach to emails
- **Safe fallbacks**: invalid inputs never break your workflow

## How to use

1. Install the plugin from the Bubble marketplace.
2. In your workflow, add the **Generate PDF** action.
3. Fill in the body content and any optional settings (paper size, orientation, font size, margin, file name, PDF title).
4. Use the returned `file_url` to display the PDF, link to it, or save it to your database.
5. Branch on `success` to handle errors gracefully.

## Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `title` | text | (empty) | PDF metadata title (shown in viewer tab/title bar) |
| `filename` | text | `document.pdf` | Output file name. `.pdf` is added automatically. |
| `paper_size` | text | `a4` | One of `a4`, `letter`, `legal` |
| `orientation` | text | `portrait` | `portrait` or `landscape` |
| `content` | text (long) | (empty) | Body text. Newlines split paragraphs. |
| `font_size` | number | 12 | Font size in points |
| `margin_mm` | number | 20 | Page margin in millimeters |

## Outputs

| Name | Type | Description |
|---|---|---|
| `file_url` | text | URL of the uploaded PDF in your Bubble file storage |
| `success` | yes/no | `yes` if generated successfully, `no` if an error occurred |
| `error` | text | Error message when `success` is `no` |

## Limitations (v1)

- **Latin characters only.** Built on Helvetica; non-Latin scripts (Japanese, Chinese, Cyrillic, etc.) are not yet supported.
- **Text only.** No images, tables, headers, or footers in v1.
- **No custom fonts.** Helvetica only.
- **Server-side only.** Runs on Bubble's server, not in the browser.

## Roadmap

- **v2** — Unicode font embedding (multilingual support)
- **v3** — Image insertion
- **v4** — Headers, footers, page numbers
- **v5** — Simple table rendering

## Pricing

TBD.

## Support

- Issues / feature requests: TBD
- Found a bug? Please include your input values and the `error` output.

## Changelog

- **1.0.0** — Initial release. A4/Letter/Legal, portrait/landscape, multi-page text output, Bubble file upload.

## Credits

Built with [jsPDF](https://github.com/parallax/jsPDF) — MIT License.
Copyright (c) 2010-2021 James Hall and the parallax/jsPDF contributors.
