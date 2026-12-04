// Kiểm tra logic Ôn tập ngắt quãng, Luyện trộn, Thám tử lỗi sai (v2.3.0)
const mem = {};
globalThis.localStorage = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
const S = await import('../src/smart.js');
const { DETECTIVE } = await import('../src/detective.js');
const { byId, ALL } = await import('../src/content.js');
let err = 0; const ok = (c, m) => { if (!c) { err++; console.log('LỖI:', m); } };
const DAY = 86400000, t0 = new Date(2026, 11, 4, 10).getTime();
S.recordMiss('t|8-2|2|0', 'Thử', t0);
ok(S.dueRefs(t0).length === 0, 'sai hôm nay chưa đến hạn ngay');
ok(S.dueRefs(t0 + DAY).length === 1, 'đến hạn sau 1 ngày');
let t = t0 + DAY, grad = false;
for (const d of [3, 7, 14, 30]) { grad = S.recordHit('t|8-2|2|0', t); ok(!grad, 'chưa tốt nghiệp'); ok(S.dueRefs(t + (d - 1) * DAY).length === 0 && S.dueRefs(t + d * DAY).length === 1, 'khoảng ' + d + ' ngày'); t += d * DAY; }
ok(S.recordHit('t|8-2|2|0', t) === true && Object.keys(S.getDeck()).length === 0, 'tốt nghiệp sau hộp 5');
S.recordMiss('khong|hop|le|0', 'x', t0); ok(Object.keys(S.getDeck()).length === 0, 'bỏ mã không hợp lệ');
// Mọi mã bài luyện tập và bài nhỏ đều sinh được câu
let n = 0;
const { getGeneratorsByLevel } = await import('../src/levels.js');
const { getLessonData } = await import('../src/lessons.js');
for (const c of ALL) {
  for (const lv of [1, 2, 3]) getGeneratorsByLevel(c, lv).forEach((_, k) => { const g = S.resolveRef(`t|${c.id}|${lv}|${k}`); ok(g && g().q, 't ' + c.id); n++; });
  c.l.forEach((_, i) => getLessonData(c, i).mini.forEach((_, k) => { const g = S.resolveRef(`m|${c.id}|${i}|${k}`); ok(g && g().q, 'm ' + c.id); n++; }));
}
for (const g of [6, 7, 8, 9]) { const r = S.mixedRefs(g, 10); ok(r.refs.length === 10 && r.refs.every((x) => S.refTopic(x).g === g), 'luyện trộn lớp ' + g); }
// Thám tử
const ids = new Set();
for (const d of DETECTIVE) {
  ok(!ids.has(d.id), 'trùng id ' + d.id); ids.add(d.id);
  ok(byId(d.cid) && byId(d.cid).g === d.g, 'chương sai ' + d.id);
  ok(d.wrong >= -1 && d.wrong < d.steps.length, 'chỉ số bước sai ' + d.id);
  ok(d.why && d.fix && d.q, 'thiếu nội dung ' + d.id);
}
for (const g of [6, 7, 8, 9]) ok(DETECTIVE.filter((d) => d.g === g && d.wrong >= 0).length >= 3, 'đủ lí do nhiễu lớp ' + g);
ok(S.firstStep('Δ = 1 ⇒ x = 2') === 'Δ = 1' && S.firstStep('x = 5.') === '', 'gợi bước đầu');
console.log(`${n} mã câu ôn tập, ${DETECTIVE.length} vụ thám tử, ${err} lỗi`);
process.exit(err ? 1 : 0);
