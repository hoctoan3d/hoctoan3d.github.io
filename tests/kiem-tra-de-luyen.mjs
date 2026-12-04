// Kiểm tra dữ liệu đề luyện theo cấu trúc (v2.4.0)
const { MOCK_EXAMS } = await import('../src/mock-exams.js');
const { REAL_EXAMS } = await import('../src/real-exams.js');
let err = 0; const ok = (c, m) => { if (!c) { err++; console.log('LỖI:', m); } };
const ids = new Set(REAL_EXAMS.map((e) => e.id));
let nq = 0;
for (const e of MOCK_EXAMS) {
  ok(!ids.has(e.id), 'trùng id ' + e.id); ids.add(e.id);
  ok(e.title && e.model && e.minutes && e.parts.length, 'thiếu thông tin ' + e.id);
  for (const q of e.quiz) {
    nq++;
    if (q.type === 'mc') ok(Array.isArray(q.choices) && q.ans >= 0 && q.ans < q.choices.length && new Set(q.choices).size === q.choices.length, 'mc ' + e.id + ' ' + q.q.slice(0, 40));
    else if (q.type === 'pair') ok(q.ans.length === 2 && q.ans.every(Number.isFinite), 'pair ' + e.id);
    else ok(q.type === 'num' && Number.isFinite(q.ans), 'num ' + e.id + ' ' + q.q.slice(0, 40));
    ok(q.sol, 'thiếu lời giải ' + e.id);
  }
  for (const p of e.parts) ok(p.q && p.sol && p.pts, 'phần ' + e.id + ' ' + p.label);
}
// Cấu trúc trắc nghiệm Hải Phòng: 12 + 4×4 + 6
for (const id of ['luyen-hp-2026-1', 'luyen-hp-2025-2']) { const e = MOCK_EXAMS.find((x) => x.id === id); ok(e.quiz.filter((q) => q.type === 'mc' && !q.ds).length === 12 && e.quiz.filter((q) => q.ds).length === 16 && e.quiz.filter((q) => q.type === 'num').length === 6, 'cấu trúc ' + id); }
for (const g of [6, 7, 8, 9]) { const e = MOCK_EXAMS.find((x) => x.id === 'luyen-ck1-toan' + g); ok(e.quiz.filter((q) => q.type === 'mc' && !q.ds).length === 12 && e.quiz.filter((q) => q.ds).length === 8 && e.quiz.filter((q) => q.type === 'num').length === 4, 'cấu trúc CK1 lớp ' + g); }
console.log(`${MOCK_EXAMS.length} đề luyện, ${nq} câu chấm tự động, ${err} lỗi`);
process.exit(err ? 1 : 0);
