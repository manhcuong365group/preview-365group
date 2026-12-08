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

# ---------------- CAMERA VINFAST ----------------
cam_crit = [
 ('C1', 'Dữ kiện và claim theo hồ sơ xác nhận; kit nguồn T400 ghi xác nhận theo xe, không điền mã'),
 ('C2', 'Hỗ trợ chọn dòng xe, sản phẩm và tư vấn; cấu hình theo xe và nhu cầu đặt trước danh sách ca'),
 ('C3', 'Nội dung, hướng dẫn và media'),
 ('S1', 'Intent theo hãng xe; URL dự kiến'),
 ('S2', 'Cấu trúc SEO on-page, FAQ'),
 ('S3', 'Liên kết và triển khai trong phạm vi preview'),
 ('G1', 'Trả lời theo dòng xe; ma trận dòng xe × mẫu camera × bộ nguồn'),
 ('G2', 'Giới hạn claim, nhãn Đã lắp / Gợi ý, Parking Mode cần xác nhận theo xe'),
 ('G3', 'Nguồn và thông tin kiểm duyệt kỹ thuật'),
 ('U1', 'Desktop 1280 px, mobile 375 px: không tràn ngang; ma trận cuộn ngang trong khung'),
 ('U2', 'Lọc VF 3, VF 7, EC Van; popup đồng bộ dòng xe'),
 ('U3', 'Hồ sơ và phiên bản build 08/12/2026')]
def cam():
    build('auto365/camera-hanh-trinh-vinfast/phieu-duyet/PHIEU_U3_CAMERA_VINFAST_V23_DA_DUYET_20261208.pdf',
     'AUTO365 V2.3  |  CAMERA VINFAST  |  08/12/2026', 'Camera hành trình theo dòng xe VinFast', 
     [['Preview', 'https://preview-365group.pages.dev/camera-hanh-trinh-vinfast/'],
      ['Production dự kiến', 'https://auto365.vn/camera-hanh-trinh/vinfast'],
      ['Phạm vi', 'Landing theo hãng xe; nghiệm thu preview, bản bổ sung hồ sơ KD-27'],
      ['Căn cứ', 'Phiếu KD-27 (rà 07/12/2026), biên bản rà soát Codex 08/12/2026 (RA-SOAT-KD-27-20261208), hồ sơ nộp lại KD-27 (HO-SO-NOP-LAI-KD-27-20261208) và xác nhận của owner ngày 08/12/2026'],
      ['Kiểm duyệt kỹ thuật', 'Nguyễn Quang Đạo; lastReviewed: 2026-12-08'],
      ['Revision', 'dateModified: 2026-12-08'],
      ['SHA bản trang', 'ba24e26a704eaac8a1221654fd76542bb851d103'],
      ['Ghi chú sau duyệt', 'Sau duyệt: 63235eb6 chỉ đổi hiển thị mục Chọn camera theo nhóm xe sang accordion (theo yêu cầu owner 08/12), không đổi nội dung/dữ liệu. aec80a42 gộp ma trận dòng xe × camera × bộ nguồn vào accordion nhóm xe theo yêu cầu owner 08/12 (bỏ bảng ma trận; dòng chú thích bộ nguồn theo mẫu camera đặt trong khối) và đổi mục Chọn camera theo nhóm xe thành accordion cả block (mặc định thu gọn, nút Xem chi tiết / Thu gọn), không đổi dữ liệu.']],
     [['Dòng xe / ca thực tế', '14 dòng xe / 12 ca; VF 3: 5, VF 7: 0, EC Van: 1'],
      ['Ma trận dòng xe × camera × bộ nguồn', '19 hàng: 12 Đã lắp (có link ca và link trang SKU), 7 Gợi ý (chưa có ca); đặt trước danh sách ca'],
      ['Kit nguồn / Parking Mode', 'Chép từ trang SKU auto365.vn; T400 ghi xác nhận theo xe (SKU mâu thuẫn); mọi hàng ghi Parking Mode cần xác nhận theo xe'],
      ['Hướng dẫn / video', '4 nhóm hướng dẫn; 3 video, clip xe khác có nhãn minh họa'],
      ['Sản phẩm / FAQ', '1 OfferCatalog, 8 mục; 5 FAQ hiển thị và FAQPage'],
      ['Form', 'camera_vinfast và camera_vinfast_popup; POST /api/leads'],
      ['Media', 'ĐÃ DUYỆT theo xác nhận phụ trách']],
     cam_crit,
     'U1, U2, U3: ĐÃ KIỂM TRA VÀ HOÀN TẤT. Media: ĐÃ DUYỆT. Kết quả ghi nhận theo hồ sơ nộp lại KD-27, biên bản rà soát Codex 08/12/2026 và xác nhận của owner.',
     'Không chấm điểm production trong nghiệm thu preview.',
     [['PROD-01', 'Mở route HTTP 200, cho phép index; đồng bộ canonical, og:url, JSON-LD và breadcrumb.'],
      ['PROD-02', 'Thêm URL vào sitemap Auto365.vn.'],
      ['PROD-03', 'Thêm liên kết từ hub /camera-hanh-trinh.'],
      ['PROD-04', 'Bỏ noindex,nofollow khi public.'],
      ['PROD-05', 'Phục vụ og:image trên host auto365.vn và cập nhật URL ảnh.'],
      ['PROD-06', 'Đối soát hai form với POST /api/leads; chỉ báo thành công khi trả {"success": true} và lưu được dòng xe, nhu cầu.'],
      ['PROD-07', 'Cung cấp URL trang dòng xe VinFast thật (hiện 404) để liên kết từ trang.'],
      ['PROD-08', 'Owner/KD chốt mã kit nguồn T400 (trang SKU mâu thuẫn UP03/UP04 và UP03/UP06); đến lúc đó giữ ghi xác nhận theo xe.']],
     'Tám hạng mục production được bàn giao IT/owner, không tính là lỗi preview. Phiếu không xác nhận đã deploy production.')

# ---------------- TOP BI GẦM ----------------
top_crit = [
 ('C1', 'Giá 8 thẻ khớp SKU 08/12/2026, cùng đơn vị đồng/cặp; tách thiết bị, VAT, công; nhóm 5,5–6 triệu ghi vượt ngân sách'),
 ('C2', 'Không claim tuyệt đối; so sánh công suất là thông số công bố, không suy ra độ sáng; title "đáng mua hiện nay" theo owner chốt'),
 ('C3', '12/12 ảnh tải thành công khi cuộn thật 400 px ở 1280 và 375; giữ tỉ lệ'),
 ('S1', '1 H1; canonical auto365.vn; og:title/description/url/type/image; robots noindex,nofollow'),
 ('S2', 'JSON-LD parse được; FAQPage 7 câu khớp phần hiển thị; ItemList tách 4 + 4; BreadcrumbList'),
 ('S3', 'Title/H1/og/WebPage/BlogPosting thống nhất; reviewedBy, lastReviewed/dateModified 2026-12-08'),
 ('G1', 'Điều kiện lắp, lens, công suất Cos/Pha, nhiệt màu, giá chưa VAT/công lắp, giới hạn không suy ra độ sáng từ watt'),
 ('G2', 'Địa chỉ, giờ T2–T7 08:30–18:30, Chủ nhật nghỉ, hotline 0365 365 911; không openingHours sai trong JSON-LD'),
 ('G3', 'Quy trình kiểm tra hốc đèn/hệ điện, báo giá theo xe, lắp đặt, cân chỉnh; tuyến chọn 3 bước; 2 ca thật có link hồ sơ'),
 ('U1', 'Playwright trên preview: 1280 và 375 px không tràn ngang (overflow 0); bảng đơn vị cuộn ngang trong khung; 12/12 ảnh tải'),
 ('U2', 'Nút "Tư vấn lắp đặt" mở popup, tự chọn sản phẩm (Titan 301) ở cả 1280 và 375; form POST /api/leads, form_id đúng'),
 ('U3', 'Khối "Kiểm tra nội bộ" chỉ hiện trên preview; hồ sơ và phiên bản build 348f9d35 ngày 08/12/2026')]

def top():
    build('auto365/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf',
     'AUTO365 V2.3  |  TOP BI GẦM DƯỚI 5 TRIỆU  |  08/12/2026', 'Top bi gầm ô tô dưới 5 triệu đồng đáng mua hiện nay',
     [['Preview', 'https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/'],
      ['Production dự kiến', 'https://auto365.vn/top-bi-gam-o-to-duoi-5-trieu'],
      ['Phạm vi', 'Bài cẩm nang/Top theo chủ đề; nghiệm thu preview'],
      ['Căn cứ', 'Phiếu KD-31 (07/12/2026), biên bản rà soát Codex 08/12/2026 (RA-SOAT-KD-31-20261208), hồ sơ nộp lại KD-31 (HO-SO-NOP-LAI-KD-31-20261208); owner xác nhận 08/12/2026'],
      ['Bản trang đã kiểm', 'Commit 348f9d35 (348f9d355666f4c207d5939d79e6dfaaec96feb5)'],
      ['Kiểm duyệt kỹ thuật', 'Nguyễn Quang Đạo; lastReviewed: 2026-12-08'],
      ['Revision', 'dateModified: 2026-12-08']],
     [['Số mẫu', '8 thẻ sản phẩm (ItemList 4 + 4): 4 mẫu dưới 5 triệu + 4 mẫu vượt ngân sách (nhãn "Vượt ngân sách 5 triệu")'],
      ['Giá / đơn vị', 'Đối chiếu 8 trang SKU auto365.vn ngày 08/12/2026 (HTTP 200): Titan 301 3.500.000; F10 New 2025 4.300.000; 301 V2 4.500.000; F10 2.0 New 4.500.000; F10 Pro V2 5.500.000; X3 Ultra 5.500.000; F10 Turbo V2 6.000.000; GTR G1 Turbo V2 6.000.000 (đồng/cặp = bộ 02 đèn, tiền thiết bị, chưa VAT, công lắp, pát gá, vật tư)'],
      ['Bảng đơn vị', 'Khối #bang-gia-don-vi: thiết bị / VAT / công lắp / pát-dây-vật tư tách riêng'],
      ['Phân vai GTR', 'Bài cùng chủ đề trên site GTR: https://gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu. Bài Auto365 đi theo tuyến hốc 2/3 inch → nhiệt màu → chi phí hoàn thiện, có ca thật, không nhân bản bảng. Chưa đặt link ra GTR trên trang (chờ owner đồng ý)'],
      ['Ảnh', '12 ảnh, tải 12/12 ở 1280 px và 375 px (cuộn thật 400 px) trên preview thật'],
      ['FAQ', '7 FAQ hiển thị; FAQPage JSON-LD 7 mục khớp'],
      ['Form', 'Popup form_id top_bi_gam_duoi_5tr_popup; POST /api/leads'],
      ['Liên hệ', 'Hotline 0365 365 911; T2–T7 08:30–18:30, Chủ nhật nghỉ'],
      ['Schema', 'Organization, WebPage, BlogPosting, ItemList ×2, BreadcrumbList, FAQPage; 1 H1; robots noindex,nofollow']],
     top_crit,
     'U1, U2, U3: ĐÃ KIỂM TRA VÀ HOÀN TẤT cho bản 08/12/2026. Kết quả ghi nhận theo biên bản rà soát và kiểm tra preview ngày 08/12/2026 (12/12 tiêu chí PASS) và xác nhận của owner.',
     'Không chấm điểm production trong nghiệm thu preview. Điểm còn mở không ảnh hưởng 12 tiêu chí: link ra bài GTR chờ owner đồng ý; nhãn W/đèn và dấu "~" theo SKU chờ Product xác nhận.',
     [['PROD-01', 'Mở route HTTP 200 đúng nội dung (hiện soft 404), cho phép index; đồng bộ canonical, og:url, JSON-LD và breadcrumb; đường dẫn không tồn tại trả 404/410.'],
      ['PROD-02', 'Thêm URL vào sitemap Auto365.vn.'],
      ['PROD-03', 'Thêm liên kết từ hub bi gầm / bài liên quan trên auto365.vn.'],
      ['PROD-04', 'Bỏ noindex,nofollow khi public.'],
      ['PROD-05', 'Phục vụ og:image trên host auto365.vn và cập nhật URL ảnh.'],
      ['PROD-06', 'Đối soát form top_bi_gam_duoi_5tr_popup với POST /api/leads; chỉ báo thành công khi trả {"success": true} và lưu lead + model.'],
      ['PROD-07', 'Xoá khối "Kiểm tra nội bộ" (#internal-check + script) và thư mục phieu-duyet/ (PDF) trước khi lên production.']],
     'Các hạng mục production được bàn giao IT, không tính là lỗi preview. Phiếu không xác nhận đã deploy production.')

if __name__ == '__main__':
    cam(); top()
