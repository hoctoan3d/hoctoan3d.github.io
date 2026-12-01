// Xuất nội dung + đề mẫu ra file chữ để nhân viên AI soát
import { GRADES, MACH } from '../src/content.js';
const txt = (h) => String(h)
  .replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '($1)/($2)')
  .replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<sub>(.*?)<\/sub>/g, '_$1').replace(/<br>/g, ' | ')
  .replace(/<div class="hint">.*?<\/div>/g, ' [nhập hệ số của π]').replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
let out = 'NỘI DUNG APP HỌC TOÁN 3D (lớp 6–9, theo mục lục SGK Kết nối tri thức) — BẢN ĐỂ SOÁT\n';
for (const { g, list } of GRADES) for (const c of list) {
  out += `\n===== [${c.id}] LỚP ${g} – CHƯƠNG ${c.n}. ${c.t} (${MACH[c.m][0]}; Bài ${c.b[0]}–${c.b[1]}) =====\n`;
  out += 'Kiến thức:\n' + c.th.map((x, i) => `  K${i + 1}. ${txt(x)}`).join('\n') + '\n';
  out += `Ví dụ: ${txt(c.ex[0])} → ${txt(c.ex[1])}\nLưu ý: ${txt(c.tip)}\n`;
  c.gen.forEach((gn, gi) => { const q = gn(); const a = q.type === 'mc' ? txt(q.choices[q.ans]) : q.type === 'pair' ? `(${q.ans.join('; ')})` : +q.ans.toFixed(6);
    out += `  D${gi + 1}. ${txt(q.q)}${q.type === 'mc' ? ' [Lựa chọn: ' + q.choices.map(txt).join(' / ') + ']' : ''}\n      Đáp án: ${a}. Lời giải: ${txt(q.sol)}\n`; });
}
process.stdout.write(out);