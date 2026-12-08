// Dựng PDF hồ sơ nộp lại KD-27 từ file MD cùng thư mục (mini markdown -> HTML -> puppeteer PDF).
const fs = require('fs'), path = require('path');
const puppeteer = require('puppeteer');
const root = path.resolve(__dirname, '../..');
const md = fs.readFileSync(path.join(__dirname, 'HO-SO-NOP-LAI-KD-27-20261208.md'), 'utf8').replace(/\r\n/g, '\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inl = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/(https?:\/\/[^\s<)]+[^\s<).,;])/g, '<a href="$1">$1</a>');
const cells = l => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
let out = [], lines = md.split('\n'), i = 0;
while (i < lines.length) {
  const l = lines[i];
  if (/^# /.test(l)) out.push(`<h1>${inl(l.slice(2))}</h1>`);
  else if (/^## /.test(l)) out.push(`<h2>${inl(l.slice(3))}</h2>`);
  else if (/^\|/.test(l)) {
    const h = cells(l); i += 2; let rows = [];
    while (i < lines.length && /^\|/.test(lines[i])) rows.push(cells(lines[i++]));
    i--;
    out.push('<table><tr>' + h.map(c => `<th>${inl(c)}</th>`).join('') + '</tr>' + rows.map(r => '<tr>' + r.map(c => `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</table>');
  } else if (/^- /.test(l)) {
    let li = [];
    while (i < lines.length && /^- /.test(lines[i])) li.push(`<li>${inl(lines[i++].slice(2))}</li>`);
    i--; out.push('<ul>' + li.join('') + '</ul>');
  } else if (l.trim()) out.push(`<p>${inl(l)}</p>`);
  i++;
}
const css = `body{font-family:Arial,sans-serif;font-size:11px;line-height:1.45;color:#222}h1{font-size:18px}h2{font-size:14px;margin-top:18px}
table{border-collapse:collapse;width:100%;margin:8px 0}th,td{border:1px solid #ccc;padding:6px 9px;text-align:left;vertical-align:top}th{background:#f5f5f5}
code{font-family:Consolas,monospace;font-size:10px;background:#f2f2f2;padding:0 2px;word-break:break-all}a{color:#0b57d0}`;
(async () => {
  const b = await puppeteer.launch(); const p = await b.newPage();
  await p.setContent(`<!doctype html><html lang="vi"><meta charset="utf-8"><style>${css}</style><body>${out.join('\n')}</body></html>`);
  await p.pdf({ path: path.join(root, 'auto365/camera-hanh-trinh-vinfast/phieu-duyet/HO-SO-NOP-LAI-KD-27-20261208.pdf'), format: 'A4', margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } });
  await b.close();
})();
