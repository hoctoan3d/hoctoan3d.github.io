// Kiểm tra dữ liệu Kho giáo án các môn: đủ trường, đủ khung 5512 (4 hoạt động, mỗi hoạt động a–d).
import { GIAO_AN, MON_THCS } from '../src/giao-an/index.js';
let loi = 0;
const bao = (m) => { loi++; console.log('LỖI:', m); };
const keys = new Set(MON_THCS.map((m) => m.key));
const ids = new Set();
for (const x of GIAO_AN) {
  for (const k of ['mon', 'lop', 'bai', 'nhom', 'ten', 'tiet', 'html']) if (x[k] === undefined || x[k] === '') bao(`${x.bai}: thiếu ${k}`);
  if (!keys.has(x.mon)) bao(`${x.bai}: môn ${x.mon} không có trong MON_THCS`);
  const id = `${x.mon}-${x.lop}-${x.bai}`; if (ids.has(id)) bao(`trùng ${id}`); ids.add(id);
  const h = x.html;
  for (const t of ['OBJECTIVES', 'MATERIALS', 'PROCEDURES']) if (!h.includes(t) && !h.includes({ OBJECTIVES: 'MỤC TIÊU', MATERIALS: 'THIẾT BỊ', PROCEDURES: 'TIẾN TRÌNH' }[t])) bao(`${x.bai}: thiếu phần ${t}`);
  const acts = (h.match(/<b>(Activity|Hoạt động) \d\./g) || []).length;
  if (acts < 4) bao(`${x.bai}: chỉ có ${acts} hoạt động`);
  for (const t of ['a) ', 'b) ', 'c) ', 'd) ']) { const n = h.split(t).length - 1; if (n < acts) bao(`${x.bai}: mục "${t.trim()}" có ${n}/${acts}`); }
  if (/<(script|iframe)/i.test(h)) bao(`${x.bai}: có thẻ không an toàn`);
  const mo = (h.match(/<(ul|ol)>/g) || []).length, dong = (h.match(/<\/(ul|ol)>/g) || []).length;
  if (mo !== dong) bao(`${x.bai}: danh sách mở ${mo} đóng ${dong}`);
}
console.log(`Kho giáo án: ${GIAO_AN.length} tiết, ${new Set(GIAO_AN.map((x) => x.nhom)).size} nhóm, ${loi} lỗi`);
process.exit(loi ? 1 : 0);
