# -*- coding: utf-8 -*-
"""Dựng lại 2 phiếu U3 V2.3 bản 08/12/2026 theo mẫu phiếu 05/12 (ReportLab + DejaVu Sans).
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


crit=[
 ('C1','Giá/cặp, Cos/Pha, nhiệt màu (cố định / đổi trên cùng đèn / chọn phiên bản), lens, bảo hành của 5 mẫu khớp SKU auto365.vn ngày 08/12/2026; bản 24V nêu riêng; GTR ghi bảo hành điện tử'),
 ('C2','Không claim tuyệt đối; công suất là số công bố, không suy ra độ sáng; bài nêu rõ không phải thử nghiệm độc lập; phương pháp chọn 5 mẫu'),
 ('C3','9/9 ảnh tải thành công ở 1280 và 375 px (ảnh sản phẩm lấy từ trang SKU, object-fit contain, không cắt)'),
 ('S1','1 H1; title, meta description, canonical, og:title/description/url/type/image; robots noindex,nofollow (preview)'),
 ('S2','JSON-LD parse được: Organization, WebPage, BlogPosting, ItemList 5 mẫu, BreadcrumbList, FAQPage 8 câu khớp phần hiển thị'),
 ('S3','Title/H1/og/WebPage/BlogPosting thống nhất; author = Organization Auto365; reviewedBy Person Nguyễn Quang Đạo; lastReviewed/dateModified 2026-12-08'),
 ('G1','Trả lời nhanh đầu bài; bảng so sánh; 8 FAQ 71–85 chữ/câu dùng dữ liệu trong bài; điều kiện lắp (hốc, chiều sâu, pát, điện áp)'),
 ('G2','Địa chỉ 4/4/1/7 Đường số 3, P. Hiệp Bình; T2–T7 08:30–18:30, Chủ nhật nghỉ; hotline đèn 0365 365 911; không dùng từ claim'),
 ('G3','5 ca thật có link bài đăng và ngày; nguồn dữ liệu kèm ngày đối chiếu 08/12/2026; Auto365 nêu rõ là đơn vị kinh doanh'),
 ('U1','Trình duyệt headless ở 1280 và 375 px: không tràn ngang (overflow 0); bảng, lưới thẻ, ô chênh giá, ca thật cuộn ngang trong khung trên 375 px'),
 ('U2','Nút "Nhận tư vấn" mở popup, tự chọn sản phẩm (kiểm F10 Turbo V2) ở 375 px; form POST /api/leads, form_id top_bi_gam_3_inch_popup; không gửi lead thật'),
 ('U3','Khối "Duyệt nội bộ" chỉ hiện trên preview; hồ sơ và phiên bản build ngày 08/12/2026'),
]
def top3():
    build('auto365/top-bi-gam-3-inch/phieu-duyet/PHIEU_U3_TOP_BI_GAM_3_INCH_V23_DA_DUYET_20261208.pdf',
     'AUTO365 V2.3  |  TOP 5 BI GẦM 3 INCH  |  08/12/2026','Top 5 bi gầm 3 inch đáng mua 2026',
     [['Preview','https://preview-365group.pages.dev/top-bi-gam-3-inch/'],
      ['Production dự kiến','https://auto365.vn/top-bi-gam-3-inch'],
      ['Phạm vi','Bài cẩm nang/Top theo chủ đề; nghiệm thu preview'],
      ['Căn cứ','Bản nháp owner, đối chiếu 5 trang SKU auto365.vn ngày 08/12/2026, phiếu chấm Codex V2.3 08/12/2026 (92/100, đã sửa các mục sửa được trên preview) và xác nhận của owner ngày 08/12/2026'],
      ['Bản trang đã kiểm','Commit 9030d27b (9030d27b14087f7df953994b072492da785de0ce)'],
      ['Kiểm duyệt kỹ thuật','Nguyễn Quang Đạo; lastReviewed: 2026-12-08'],
      ['Revision','dateModified: 2026-12-08; datePublished tạm 2026-12-08 (owner có thể đổi)']],
     [['Số mẫu','5 mẫu lens 3 inch (ItemList): X-Light F10 New 2025, 301 V2, F10 Pro V2, F10 Turbo V2, GTR G1 Turbo V2'],
      ['Giá / đơn vị','4.300.000; 4.500.000; 5.500.000; 6.000.000; 6.000.000 đồng/cặp (bộ 02 đèn), chưa VAT, công lắp, pát, phụ kiện; bản 24V nêu riêng (F10 New 4.500.000, Turbo V2 6.200.000)'],
      ['Nhiệt màu','F10 New 4800K cố định; 301 V2 và F10 Pro V2 đổi 3 nhiệt màu trên cùng đèn; F10 Turbo V2 chọn 1 phiên bản khi mua; GTR Cos 4800K / Pha 4300K'],
      ['Ca thật','5 hồ sơ có link và ngày đăng (CR-V 2018, BR-V 2024, Innova Cross 2024, Civic RS 2024, BMW X6 2019), lắp tại Trụ Sở Chính'],
      ['Ảnh','9 ảnh, tải 9/9 ở 1280 px và 375 px; ảnh sản phẩm từ trang SKU'],
      ['FAQ','8 FAQ hiển thị 71–85 chữ; FAQPage JSON-LD 8 mục khớp'],
      ['Form','Popup top_bi_gam_3_inch_popup; POST /api/leads'],
      ['Liên hệ','Hotline 0365 365 911; T2–T7 08:30–18:30, Chủ nhật nghỉ'],
      ['Link hub','Đã thêm link từ auto365/bi-gam/index.html (preview)']],
     crit,
     'U1, U2, U3: ĐÃ KIỂM TRA VÀ HOÀN TẤT cho bản 08/12/2026. Kết quả ghi nhận theo kiểm tra preview bằng trình duyệt headless, phiếu chấm Codex 08/12/2026 và xác nhận của owner. Kỹ thuật: Nguyễn Quang Đạo ĐÃ DUYỆT theo xác nhận của owner ngày 08/12/2026 (không chèn chữ ký).',
     'Không chấm điểm production trong nghiệm thu preview. Điểm còn mở không ảnh hưởng 12 tiêu chí: câu hỏi owner (giữ 5 mẫu, ca Civic RS 2024, ngày đăng thật) đang dùng mặc định tạm.',
     [['PROD-01','Mở route HTTP 200 đúng nội dung (hiện chưa có), cho phép index; đồng bộ canonical, og:url, JSON-LD và breadcrumb.'],
      ['PROD-02','Thêm URL vào sitemap Auto365.vn.'],
      ['PROD-03','Thêm liên kết từ hub bi gầm (đã thêm trên preview); chỉ đưa hub lên sau khi bài public.'],
      ['PROD-04','Bỏ noindex,nofollow khi public.'],
      ['PROD-05','Phục vụ og:image trên host auto365.vn và cập nhật URL ảnh.'],
      ['PROD-06','Đối soát form top_bi_gam_3_inch_popup với POST /api/leads; chỉ báo thành công khi trả {"success": true} và lưu lead + dòng xe.'],
      ['PROD-07','Xoá khối "Duyệt nội bộ" (#internal-check + script) và thư mục phieu-duyet/ (PDF) trước khi lên production.']],
     'Các hạng mục production được bàn giao IT, không tính là lỗi preview. Phiếu không xác nhận đã deploy production.')
top3()
