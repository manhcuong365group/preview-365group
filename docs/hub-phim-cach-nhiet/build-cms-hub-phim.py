# Tạo gói CMS từ auto365/phim-cach-nhiet/index.html: thân bài bọc .a365, CSS scope, bỏ header/footer giả,
# noindex, mục Duyệt nội bộ. Giữ JSON-LD, form /api/leads, popup, icon liên hệ.
import sys, re
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()

css = re.search(r'<style>(.*?)</style>', s, re.S).group(1)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)

def scope_sel(sel):
    sel = sel.strip()
    if not sel: return sel
    if sel in (':root', 'html', 'body'): return '.a365'
    if sel == '*': return '.a365 *'
    if sel.startswith('.js-tabs'): return '.a365' + sel
    return '.a365 ' + sel

def scope(block):
    outp, i = [], 0
    while i < len(block):
        j = block.find('{', i)
        if j < 0: outp.append(block[i:]); break
        head = block[i:j].strip()
        if head.startswith('@media') or head.startswith('@supports'):
            depth, k = 1, j + 1
            while depth:
                if block[k] == '{': depth += 1
                elif block[k] == '}': depth -= 1
                k += 1
            outp.append(head + '{' + scope(block[j + 1:k - 1]) + '}'); i = k; continue
        k = block.find('}', j)
        outp.append(','.join(scope_sel(x) for x in head.split(',')) + block[j:k + 1]); i = k + 1
    return ''.join(outp)

scss = scope(css)
scss = '.a365{font:16px/1.65 system-ui,-apple-system,Segoe UI,sans-serif}' + scss

ld = re.search(r'<script type="application/ld\+json">.*?</script>', s, re.S).group(0)
body = re.search(r'<body>(.*)</body>', s, re.S).group(1)
body = re.sub(r'<div class="top">.*?</div></div>', '', body, count=1, flags=re.S)
body = re.sub(r'<header class="nav">.*?</header>', '', body, count=1, flags=re.S)
body = re.sub(r'<footer class="footer">.*?</footer>', '', body, count=1, flags=re.S)
body = re.sub(r'<aside id="internal-check".*?</aside>', '', body, count=1, flags=re.S)
body = re.sub(r"\n\(function\(\)\{if\(/pages.*?\}\)\(\);", '', body, count=1, flags=re.S)
body = body.replace("document.documentElement.classList.add('js-tabs')", "document.querySelector('.a365').classList.add('js-tabs')")
body = body.replace('<main>', '').replace('</main>', '')
assert 'internal-check' not in body and 'noindex' not in body and "documentElement.classList" not in body

title = re.search(r'<title>(.*?)</title>', s).group(1)
desc = re.search(r'<meta content="([^"]*)" name="description"/>', s).group(1)
doc = ('<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/>'
       '<title>' + title + '</title><meta content="' + desc + '" name="description"/>'
       '<link href="https://auto365.vn/phim-cach-nhiet" rel="canonical"/>' + ld + '</head><body>\n'
       '<!-- ===== BẮT ĐẦU PHẦN DÁN CMS ===== -->\n<style>' + scss + '</style>\n<div class="a365">' + body.strip() +
       '</div>\n<!-- ===== HẾT PHẦN DÁN CMS ===== -->\n</body></html>\n')
open(out, 'w', encoding='utf-8', newline='\n').write(doc)
print('ok', len(doc))
