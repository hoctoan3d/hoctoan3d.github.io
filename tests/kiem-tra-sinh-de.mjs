// Kiểm tra tự động: chạy toàn bộ bộ sinh đề 39 chuyên đề + 151 bài học + 3 cấp độ + 4 mục tiêu
import { ALL } from '../src/content.js';
import { LESSONS, getLessonData } from '../src/lessons.js';
import { getGeneratorsByLevel } from '../src/levels.js';
import { THI10_TOPICS, HSG_GENS, buildDiagnosticQuestions, buildExamQuestions, buildThi10Exam, buildHsgArena } from '../src/goals-data.js';
import { REAL_EXAMS, buildRealExamQuiz } from '../src/real-exams.js';
import { compileMathExpr } from '../src/desmos.js';

let bad = 0, total = 0, gens = 0;
const strip = (h) => h.replace(/<[^>]+>/g, ' ');

function checkQ(label, q) {
  const err = [];
  if (!q.q || !q.sol) err.push('thiếu đề/lời giải');
  if (/undefined|NaN|Infinity|\[object/.test(q.q + q.sol + (q.choices || []).join())) err.push('có undefined/NaN');
  if (q.type === 'num' && !isFinite(q.ans)) err.push('đáp án không hữu hạn');
  if (q.type === 'mc') {
    if (q.ans < 0 || q.ans >= q.choices.length) err.push('chỉ số đáp án sai');
    if (new Set(q.choices).size !== q.choices.length) err.push('lựa chọn trùng: ' + q.choices.join(' | '));
  }
  if (q.type === 'pair' && !(q.ans.every(isFinite))) err.push('cặp nghiệm lỗi');
  if (err.length) {
    console.log('SAI', label, err.join(', '), '\n   ', strip(q.q).slice(0, 160));
    bad++;
    return false;
  }
  return true;
}

let lessonCount = 0;
for (const c of ALL) {
  if (!c.th?.length || !c.ex || !c.l?.length || !c.viz?.length) { console.log('THIẾU NỘI DUNG', c.id); bad++; }
  if (c.l.length !== c.b[1] - c.b[0] + 1) { console.log('SỐ BÀI KHÔNG KHỚP', c.id, c.l.length, c.b); bad++; }
  // Kiểm tra chi tiết từng bài học (151 bài)
  for (let i = 0; i < c.l.length; i++) {
    lessonCount++;
    const L = getLessonData(c, i);
    if (!LESSONS[L.key]) { console.log('THIẾU CHI TIẾT BÀI HỌC', L.key); bad++; }
    L.mini.forEach((mg, mi) => {
      gens++;
      for (let k = 0; k < 50; k++) { total++; if (!checkQ(`lesson-${L.key}.${mi}`, mg())) break; }
    });
  }
  // Kiểm tra cả 3 cấp độ luyện tập của chuyên đề
  for (const lv of [1, 2, 3]) {
    getGeneratorsByLevel(c, lv).forEach((g, gi) => {
      gens++;
      for (let i = 0; i < 60; i++) { total++; if (!checkQ(`${c.id}-lv${lv}.${gi}`, g())) break; }
    });
  }
}

// Kiểm tra thêm các bộ sinh đề Thi vào 10 & HSG
THI10_TOPICS.forEach((tp) => {
  tp.gens.forEach((g, gi) => {
    gens++;
    for (let i = 0; i < 60; i++) { total++; if (!checkQ(`thi10-${tp.id}.${gi}`, g())) break; }
  });
});

HSG_GENS.forEach((g, gi) => {
  gens++;
  for (let i = 0; i < 60; i++) { total++; if (!checkQ(`hsg.${gi}`, g())) break; }
});

for (const g of [6, 7, 8, 9]) {
  buildDiagnosticQuestions(g).forEach((q, idx) => { total++; checkQ(`diag-${g}.${idx}`, q); });
  buildExamQuestions(g, 'ck', 'all').forEach((q, idx) => { total++; checkQ(`exam-${g}.${idx}`, q); });
}
buildThi10Exam().forEach((q, idx) => { total++; checkQ(`thi10-exam.${idx}`, q); });
buildHsgArena().forEach((q, idx) => { total++; checkQ(`hsg-arena.${idx}`, q); });

// Kiểm tra Kho 14 đề thi thật / thi thử / Chuyên & HSG
if (REAL_EXAMS.length < 14) { console.log('THIẾU ĐỀ TRONG REAL_EXAMS:', REAL_EXAMS.length); bad++; }
const examIds = new Set();
REAL_EXAMS.forEach((ex) => {
  if (!ex.id || examIds.has(ex.id)) { console.log('TRÙNG/THIẾU ID ĐỀ:', ex.id); bad++; }
  examIds.add(ex.id);
  if (!ex.parts?.length || !ex.quiz?.length) { console.log('THIẾU PHẦN ĐỀ/QUIZ:', ex.id); bad++; }
  buildRealExamQuiz(ex).forEach((q, idx) => { total++; checkQ(`real-${ex.id}.${idx}`, q); });
});

const f1 = compileMathExpr('2x^2 - 3x + a');
const f2 = compileMathExpr('sqrt(x + b) + abs(-3)');
if (Math.abs(f1({ x: 2, a: 1 }) - 3) > 1e-9 || Math.abs(f2({ x: 4, b: 5 }) - 6) > 1e-9) {
  console.log('LỖI parser Desmos mini'); bad++;
}

console.log(`${ALL.length} chuyên đề, ${lessonCount} bài học, ${REAL_EXAMS.length} đề thi thật/chuyên, ${gens} dạng bài, ${total} câu đã sinh, ${bad} lỗi`);
if (bad) process.exit(1);