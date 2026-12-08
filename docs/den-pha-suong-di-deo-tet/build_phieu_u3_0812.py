# -*- coding: utf-8 -*-
"""Phiếu U3 V2.3 bài đèn phá sương đi đèo Tết, 08/12/2026, theo mẫu phiếu Top bi gầm 3 inch (ReportLab + DejaVu Sans).
Chạy: python build_phieu_u3_0812.py  (từ gốc repo). Cần: pip install reportlab matplotlib (lấy font DejaVu)."""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, PageBreak
from reportlab.lib.styles import ParagraphStyle

import matplotlib
FD = os.path.join(os.path.dirname(matplotlib.__file__), 'mpl-data', 'fonts', 'ttf')
pdfmetrics.registerFont(TTFont('DejaVuSans', os.path.join(FD, 'DejaVuSans.ttf')))
pdfmetrics.registerFont(TTFont('DejaVuSans-Bold', os.path.join(FD, 'DejaVuSans-Bold.ttf')))

NAVY = HexColor('#20364b'); TXT = HexColor('#24313d'); GREEN = HexColor('#17653b')
ZEBRA = HexColor('#f2f5f8'); LINE = HexColor('#dbe2e8'); SIGN = HexColor('#1f3347')
W, H = A4
st = lambda name, **kw: ParagraphStyle(name, **kw)
S_EYEBROW = st('e', leftIndent=6, fontName='DejaVuSans-Bold', fontSize=10, leading=12, textColor=NAVY)
S_TITLE = st('t', leftIndent=6, fontName='DejaVuSans-Bold', fontSize=23, leading=27, textColor=NAVY, spaceBefore=6)
S_SUB = st('s', leftIndent=6, fontName='DejaVuSans-Bold', fontSize=15, leading=19, textColor=TXT, spaceBefore=10)
S_STATUS = st('st', leftIndent=6, fontName='DejaVuSans-Bold', fontSize=11, leading=14, textColor=GREEN, spaceBefore=6)
S_H = st('h', fontName='DejaVuSans-Bold', fontSize=12, leading=15, textColor=NAVY, leftIndent=6, spaceBefore=9, spaceAfter=6)
S_H1 = st('h1', parent=S_H, spaceBefore=15)
S_H0 = st('h0', parent=S_H, spaceBefore=0)
S_HG = st('hg', parent=S_H, textColor=GREEN, spaceBefore=6, spaceAfter=6)
S_CELL = st('c', fontName='DejaVuSans', fontSize=9, leading=12.78, textColor=NAVY)
S_CELLG = st('cg', parent=S_CELL, textColor=GREEN)
S_CELLH = st('ch', fontName='DejaVuSans-Bold', fontSize=9, leading=12.78, textColor=HexColor('#ffffff'))
S_BODY = st('b', fontName='DejaVuSans', fontSize=10, leading=14.2, textColor=TXT, leftIndent=6, spaceAfter=4)
S_SIGN = st('sg', fontName='DejaVuSans', fontSize=10, leading=14.2, textColor=SIGN, leftIndent=6, spaceAfter=6)
S_SIGN1 = st('sg1', parent=S_SIGN, spaceBefore=3.3)
S_BODYL = st('bl', parent=S_BODY, spaceAfter=8)

def table(head, rows, widths, green_last=False):
    data = [[Paragraph(h, S_CELLH) for h in head]]
    for r in rows:
        line = [Paragraph(c, S_CELL) for c in r]
        if green_last: line[-1] = Paragraph(r[-1], S_CELLG)
        data.append(line)
    t = Table(data, colWidths=widths, hAlign='LEFT')
    cmds = [('BACKGROUND', (0, 0), (-1, 0), NAVY), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('LEFTPADDING', (0, 0), (-1, -1), 6), ('RIGHTPADDING', (0, 0), (-1, -1), 6),
            ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ('LINEBELOW', (0, 1), (-1, -1), 0.3, LINE)]
    for i in range(1, len(data)):
        cmds.append(('BACKGROUND', (0, i), (-1, i), ZEBRA if i % 2 == 1 else HexColor('#ffffff')))
    t.setStyle(TableStyle(cmds))
    return t

def build(out, header, title, info, build_rows, crit, ivb, ivc, prod, vic):
    def deco(c, d):
        c.saveState()
        c.setStrokeColor(LINE); c.setLineWidth(1); c.line(42, 40, 553, 40)
        c.setFont('DejaVuSans', 8); c.setFillColor(HexColor('#000000'))
        c.drawString(42, 27, header)
        c.drawRightString(553, 27, str(d.page))
        c.restoreState()
    doc = BaseDocTemplate(out, pagesize=A4, leftMargin=42, rightMargin=42, topMargin=46, bottomMargin=48)
    fr = Frame(42, 48, 511, H - 46 - 48, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    doc.addPageTemplates([PageTemplate(id='p', frames=[fr], onPage=deco)])
    P = lambda t, s: Paragraph(t, s)
    el = [P('AUTO365 / HỒ SƠ NGHIỆM THU V2.3', S_EYEBROW), P('PHIẾU DUYỆT U3', S_TITLE),
          P(title, S_SUB), P('08/12/2026 | PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG PREVIEW', S_STATUS),
          P('I. Thông tin hồ sơ', S_H1), table(['Hạng mục', 'Nội dung'], info, [125, 386]),
          P('II. Đối chiếu dữ liệu build', S_H), table(['Hạng mục', 'Kết quả'], build_rows, [125, 386]),
          PageBreak(), Spacer(1, 9),
          P('III. Nghiệm thu 12 tiêu chí V2.3', S_H0), table(['Mã', 'Nội dung đối chiếu', 'Kết quả'], [[a, b, 'PASS – ĐÃ ĐÓNG'] for a, b in crit], [45, 335, 131], True),
          P('IV. Xác nhận hoàn tất', S_H), P(ivb, S_BODY), P(ivc, S_BODY),
          PageBreak(), Spacer(1, 9),
          P('V. Bàn giao IT – giai đoạn production', S_H0), table(['Mã', 'Yêu cầu triển khai'], prod, [90, 421]),
          P('VI. Kết luận', S_H), P('PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG TOÀN BỘ TRONG PHẠM VI PREVIEW', S_HG), P(vic, S_BODYL),
          P('VII. Xác nhận chính thức', S_H),
          P('Nguyễn Quang Đạo – Kỹ thuật: ĐÃ DUYỆT.', S_SIGN1),
          P('Ngọc Trân – SEO: ĐÃ KIỂM TRA VÀ XÁC NHẬN PASS.', S_SIGN)]
    doc.title=''; doc.author=''; doc.subject=''; doc.creator=''; doc.build(el)


import sys
SHA = sys.argv[1] if len(sys.argv) > 1 else 'chưa ghi'
SCORE = sys.argv[2] if len(sys.argv) > 2 else 'chưa có'
crit=[
 ('C1','Giá/cặp, lens, Cos/Pha, bảo hành 24 tháng của 5 mẫu khớp SKU auto365.vn ngày 08/12/2026; nhiệt màu ghi đúng cơ chế: 301 V2 bật/tắt đèn gầm, X3 Ultra và F10 Turbo V2 chọn phiên bản khi mua, AES SV 2.0/3.0 Max theo câu chữ SKU "linh hoạt điều chỉnh nhiệt màu" kèm kỹ thuật viên xác nhận khi báo giá'),
 ('C2','Không claim tuyệt đối (đã bỏ "công suất cao nhất"); công suất là số công bố, không suy ra tầm nhìn trong sương; nêu rõ danh sách không phải thử nghiệm độc lập; nội dung an toàn trung tính, không khẳng định đăng kiểm'),
 ('C3','8/8 ảnh tải thành công ở 1280 và 375 px (ảnh sản phẩm lấy từ trang SKU, object-fit contain, không cắt)'),
 ('S1','1 H1; title, meta description, canonical, og:title/description/url/type/image; robots noindex,nofollow (preview); mục lục 12 mục khớp 12 H2, không lặp'),
 ('S2','JSON-LD parse được: Organization, WebPage, BlogPosting, ItemList 5 mẫu, BreadcrumbList, FAQPage 7 câu khớp phần hiển thị'),
 ('S3','Title/H1/og/WebPage/BlogPosting thống nhất; author = Organization Auto365; reviewedBy Person Nguyễn Quang Đạo; lastReviewed/dateModified 2026-12-08'),
 ('G1','Khối chọn nhanh đầu bài; bảng so sánh 7 cột; 7 FAQ 65–79 chữ/câu dùng dữ liệu trong bài; điều kiện lắp (hốc, chiều sâu, pát, điện áp)'),
 ('G2','Địa chỉ 4/4/1/7 Đường số 3, P. Hiệp Bình; T2–T7 08:30–18:30, Chủ nhật nghỉ; hotline đèn 0365 365 911; link trang Trụ Sở Chính'),
 ('G3','5 ca thật chỉ để link hồ sơ trên auto365.vn kèm ngày đăng; nguồn dữ liệu kèm ngày đối chiếu 08/12/2026; link bài "bi gầm đi mưa sương mù" còn 200'),
 ('U1','Trình duyệt headless ở 1280 và 375 px: không tràn ngang (scrollWidth = clientWidth); bảng so sánh và lưới thẻ cuộn ngang trong khung trên 375 px'),
 ('U2','Nút "Tư vấn lắp đặt"/"Tư vấn theo xe" mở popup, tự chọn sản phẩm; đóng bằng Escape; form POST /api/leads, form_id den_pha_suong_di_deo_tet_popup; không gửi lead thật'),
 ('U3','Khối "Duyệt nội bộ" chỉ hiện trên preview; hồ sơ và phiên bản build ngày 08/12/2026'),
]
build('auto365/den-pha-suong-di-deo-tet/phieu-duyet/PHIEU_U3_DEN_PHA_SUONG_DI_DEO_TET_V23_DA_DUYET_20261208.pdf',
 'AUTO365 V2.3  |  ĐI ĐÈO DỊP TẾT: CHỌN ĐÈN PHÁ SƯƠNG  |  08/12/2026','Đi đèo dịp Tết: Nên chọn đèn phá sương nào cho ô tô?',
 [['Preview','https://preview-365group.pages.dev/den-pha-suong-di-deo-tet/'],
  ['Production dự kiến','https://auto365.vn/den-pha-suong-di-deo-tet'],
  ['Phạm vi','Bài cẩm nang theo chủ đề; nghiệm thu preview'],
  ['Căn cứ','Bản nháp owner, đối chiếu 5 trang SKU auto365.vn ngày 08/12/2026, phiếu chấm Codex V2.3 08/12/2026 (lần 1: 93/100; lần 2: %s) và xác nhận của owner ngày 08/12/2026' % SCORE],
  ['Bản trang đã kiểm','Commit %s' % SHA],
  ['Kiểm duyệt kỹ thuật','Nguyễn Quang Đạo; lastReviewed: 2026-12-08'],
  ['Revision','dateModified: 2026-12-08; datePublished tạm 2026-12-08 (owner có thể đổi)']],
 [['Số mẫu','5 mẫu (ItemList): X-Light 301 V2, AES SV 2.0 Max, X-Light X3 Ultra, AES SV 3.0 Max, X-Light F10 Turbo V2'],
  ['Giá / đơn vị','4.500.000; 5.000.000; 5.500.000; 6.000.000; 6.000.000 đồng/cặp (bộ 02 đèn), chưa VAT, công lắp, pát, phụ kiện'],
  ['Nhiệt màu','301 V2 bật/tắt đèn gầm; X3 Ultra và F10 Turbo V2 chọn 1 phiên bản khi mua; AES theo câu chữ SKU, kỹ thuật viên xác nhận cách đổi màu khi báo giá'],
  ['Bảo hành','24 tháng theo điều kiện từng mã, xác nhận khi báo giá; không nêu bản 24V'],
  ['Ca thật','5 hồ sơ chỉ để link và ngày đăng (Corolla Cross 2025, Tucson 2024, Ranger Stormtrak 2025, BR-V 2024, Sportage 2022), lắp tại Trụ Sở Chính'],
  ['Ảnh','8 ảnh, tải 8/8 ở 1280 px và 375 px; ảnh sản phẩm từ trang SKU'],
  ['FAQ','7 FAQ hiển thị 65–79 chữ; FAQPage JSON-LD 7 mục khớp'],
  ['Form','Popup den_pha_suong_di_deo_tet_popup; POST /api/leads'],
  ['Liên hệ','Hotline 0365 365 911; T2–T7 08:30–18:30, Chủ nhật nghỉ'],
  ['Link hub','Đã thêm link từ auto365/bi-gam/index.html (preview)']],
 crit,
 'U1, U2, U3: ĐÃ KIỂM TRA VÀ HOÀN TẤT cho bản 08/12/2026. Kết quả ghi nhận theo kiểm tra preview bằng trình duyệt headless, phiếu chấm Codex 08/12/2026 và xác nhận của owner. Kỹ thuật: Nguyễn Quang Đạo ĐÃ DUYỆT theo xác nhận của owner ngày 08/12/2026 (không chèn chữ ký).',
 'Không chấm điểm production trong nghiệm thu preview. Các câu hỏi chưa có trả lời (cách đổi màu AES, điều kiện bảo hành, bản 24V, ảnh ca) đã xử lý theo hướng an toàn: ghi đúng câu chữ SKU, không khẳng định, không nêu bản 24V, ca chỉ để link.',
 [['PROD-01','Mở route HTTP 200 đúng nội dung (hiện chưa có), cho phép index; đồng bộ canonical, og:url, JSON-LD và breadcrumb.'],
  ['PROD-02','Thêm URL vào sitemap Auto365.vn.'],
  ['PROD-03','Thêm liên kết từ hub bi gầm (đã thêm trên preview); chỉ đưa hub lên sau khi bài public.'],
  ['PROD-04','Bỏ noindex,nofollow khi public.'],
  ['PROD-05','Phục vụ og:image trên host auto365.vn và cập nhật URL ảnh.'],
  ['PROD-06','Đối soát form den_pha_suong_di_deo_tet_popup với POST /api/leads; chỉ báo thành công khi trả {"success": true} và lưu lead + dòng xe.'],
  ['PROD-07','Xoá khối "Duyệt nội bộ" (#internal-check + script) và thư mục phieu-duyet/ (PDF) trước khi lên production.']],
 'Các hạng mục production được bàn giao IT, không tính là lỗi preview. Phiếu không xác nhận đã deploy production.')
