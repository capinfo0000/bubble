async function(properties, context) {
    // PDF Generator (server-side action)
    // Built with jsPDF (https://github.com/parallax/jsPDF) — MIT License.
    // Copyright (c) 2010-2021 James Hall, parallax/jsPDF contributors.

    const { jsPDF } = require('jspdf');

    const PAPER_SIZES = ['a4', 'letter', 'legal'];
    const ORIENTATIONS = ['portrait', 'landscape'];

    // 紙面 / 向きは小文字化して allowlist に無ければ既定値へ
    const paperRaw = String(properties.paper_size || '').toLowerCase().trim();
    const paper = PAPER_SIZES.includes(paperRaw) ? paperRaw : 'a4';

    const orientationRaw = String(properties.orientation || '').toLowerCase().trim();
    const orientation = ORIENTATIONS.includes(orientationRaw) ? orientationRaw : 'portrait';

    // 数値系は Number() で正規化、不正値はデフォルト
    const fontSizeNum = Number(properties.font_size);
    const fontSize = (Number.isFinite(fontSizeNum) && fontSizeNum > 0) ? fontSizeNum : 12;

    const marginNum = Number(properties.margin_mm);
    const marginMm = (Number.isFinite(marginNum) && marginNum >= 0) ? marginNum : 20;

    // ファイル名: 危険文字を _ に置換、拡張子補完、空なら document.pdf
    let filename = String(properties.filename || '').trim();
    if (!filename) filename = 'document.pdf';
    filename = filename.replace(/[^\w.\-]/g, '_');
    if (!/\.pdf$/i.test(filename)) filename += '.pdf';

    const title = properties.title ? String(properties.title) : '';
    const content = properties.content ? String(properties.content) : '';

    try {
        const doc = new jsPDF({ unit: 'mm', format: paper, orientation: orientation });
        if (title) doc.setProperties({ title: title });

        // v1 はラテン文字のみ。日本語等は v2 で Unicode フォント埋め込み対応予定
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(fontSize);

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const usableWidth = pageWidth - marginMm * 2;

        // pt -> mm 換算 (1 pt = 0.3528 mm) に行間係数 1.2
        const lineHeight = fontSize * 0.3528 * 1.2;

        let cursorY = marginMm + lineHeight;

        const paragraphs = content.split(/\r?\n/);
        for (const para of paragraphs) {
            // 空行は1行ぶん cursorY を進める
            const lines = para === '' ? [''] : doc.splitTextToSize(para, usableWidth);
            for (const line of lines) {
                if (cursorY > pageHeight - marginMm) {
                    doc.addPage();
                    cursorY = marginMm + lineHeight;
                }
                if (line !== '') {
                    doc.text(line, marginMm, cursorY);
                }
                cursorY += lineHeight;
            }
        }

        // base64 化 (dataURI プレフィックスは付けない)
        const arrayBuffer = doc.output('arraybuffer');
        const base64 = Buffer.from(arrayBuffer).toString('base64');

        // Bubble のファイルストレージへアップロード
        const uploadedUrl = await context.async(function(callback) {
            context.uploadContent(filename, base64, function(err, url) {
                if (err) return callback(err);
                callback(null, url);
            });
        });

        return {
            file_url: uploadedUrl,
            success: true,
            error: ''
        };

    } catch (e) {
        return {
            file_url: '',
            success: false,
            error: String((e && e.message) || e)
        };
    }
}
