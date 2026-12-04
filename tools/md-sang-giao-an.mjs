// Chuyển một file giáo án Markdown (mỗi tiết bắt đầu bằng "## LESSON n" hoặc "## TIẾT n")
// thành file dữ liệu src/giao-an/<ten>.js cho Kho giáo án.
// Cách dùng: node tools/md-sang-giao-an.mjs <file.md> <ten-file-ra> <mon> <lop> <nhom> <ma-bai>
// Ví dụ:     node tools/md-sang-giao-an.mjs mau-tieng-anh-9-unit-1.txt tieng-anh-9-unit-1 tieng-anh 9 "Tiếng Anh 9 – Unit 1: Local community" U1
import { readFileSync, writeFileSync } from 'node:fs';

const [, , src, out, mon, lop, nhom, ma] = process.argv;
if (!ma) { console.error('Thiếu tham số. Xem đầu file.'); process.exit(1); }

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<i>$2</i>');

function mdToHtml(md) {
  const lines = md.split('\n');
  const html = [];
  const stack = []; // các danh sách đang mở: { tag, indent }
  let para = [];
  const flushPara = () => { if (para.length) { html.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const closeLists = (indent = -1) => { while (stack.length && stack[stack.length - 1].indent > indent) html.push(`</li></${stack.pop().tag}>`); };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) { flushPara(); continue; }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) { flushPara(); closeLists(); const n = Math.min(h[1].length + 1, 4); html.push(`<h${n}>${inline(h[2])}</h${n}>`); continue; }
    if (/^---+$/.test(line.trim())) { flushPara(); closeLists(); html.push('<hr>'); continue; }
    const li = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (li) {
      flushPara();
      const indent = li[1].length, tag = /\d/.test(li[2]) ? 'ol' : 'ul';
      const top = stack[stack.length - 1];
      if (!top || indent > top.indent) { stack.push({ tag, indent }); html.push(`<${tag}><li>${inline(li[3])}`); }
      else { closeLists(indent); html.push(`</li><li>${inline(li[3])}`); }
      continue;
    }
    if (stack.length && /^\s+/.test(line)) { html[html.length - 1] += ' ' + inline(line.trim()); continue; }
    closeLists(); para.push(line.trim());
  }
  flushPara(); closeLists();
  return html.join('\n');
}

const md = readFileSync(src, 'utf8');
const parts = md.split(/\n(?=## (?:LESSON|TIẾT) \d+)/);
const intro = parts.shift();
const title = (intro.match(/^# (.*)$/m) || [, nhom])[1];
const entries = parts.map((p, i) => {
  const body = p.replace(/\n---\s*$/, '').trim();
  const ten = body.split('\n')[0].replace(/^##\s+/, '').trim();
  const head = `<p style="text-align:center"><b>${esc(title)}</b></p><p>Môn học: ${esc(nhom.split('–')[0].trim().replace(/\s*\d+$/, ''))}; lớp: ${lop}. Thời gian thực hiện: 1 tiết.</p>`;
  return { mon, lop: +lop, bai: `${ma}-L${i + 1}`, nhom, ten, tiet: 1, html: head + mdToHtml(body) };
});
const note = (intro.split('\n').slice(1).join('\n').trim().split('\n\n')[0] || '').trim();
writeFileSync(`src/giao-an/${out}.js`,
  `// Tạo tự động từ ${src.split('/').pop()} bằng tools/md-sang-giao-an.mjs – sửa file gốc rồi chạy lại, không sửa tay file này.\n` +
  `export const GHI_CHU = ${JSON.stringify(note)};\n` +
  `export default ${JSON.stringify(entries, null, 1)};\n`);
console.log(`Đã ghi src/giao-an/${out}.js: ${entries.length} tiết`);
