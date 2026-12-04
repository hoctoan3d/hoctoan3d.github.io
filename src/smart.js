// Học thông minh: ôn tập ngắt quãng (Leitner), thống kê lỗi sai, gợi ý từng bậc, luyện trộn
import { store } from './util.js';
import { ALL, byId } from './content.js';
import { getLessonData } from './lessons.js';
import { getGeneratorsByLevel } from './levels.js';

// Khoảng cách ôn theo hộp (ngày): sai -> hộp 1 (ôn lại sau 1 ngày); đúng -> lên hộp, giãn dần
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];
const DAY = 86400000;
const today0 = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

// ref: 't|<cid>|<lv>|<k>'  (bài luyện tập theo cấp)  hoặc  'm|<cid>|<bài idx>|<k>' (bài tập nhỏ của bài học)
export function resolveRef(ref) {
  const [kind, cid, a, k] = String(ref).split('|');
  const c = byId(cid);
  if (!c) return null;
  if (kind === 't') return getGeneratorsByLevel(c, +a)[+k] || null;
  if (kind === 'm') return getLessonData(c, +a).mini[+k] || null;
  return null;
}
export function refTopic(ref) { return byId(String(ref).split('|')[1]) || null; }

export const getDeck = () => store.get('review_deck', {});
const saveDeck = (d) => store.set('review_deck', d);

export function recordMiss(ref, title, now = Date.now()) {
  if (!ref || !resolveRef(ref)) return;
  const d = getDeck();
  const old = d[ref];
  d[ref] = { box: 1, due: today0(now) + BOX_DAYS[1] * DAY, miss: (old?.miss || 0) + 1, title: title || old?.title || '', at: now };
  saveDeck(d);
}

// Trả về true nếu câu đã "tốt nghiệp" (đúng ở hộp cuối) và rời khỏi hộp ôn
export function recordHit(ref, now = Date.now()) {
  const d = getDeck();
  const it = d[ref];
  if (!it) return false;
  if (it.box >= BOX_DAYS.length - 1) { delete d[ref]; saveDeck(d); return true; }
  it.box += 1;
  it.due = today0(now) + BOX_DAYS[it.box] * DAY;
  it.at = now;
  saveDeck(d);
  return false;
}

export function dueRefs(now = Date.now()) {
  const d = getDeck(), t = today0(now) + DAY - 1;
  return Object.entries(d).filter(([ref, it]) => it.due <= t && resolveRef(ref)).sort((a, b) => a[1].due - b[1].due).map(([ref]) => ref);
}

export function deckList() {
  return Object.entries(getDeck()).map(([ref, it]) => ({ ref, ...it, topic: refTopic(ref) })).filter((x) => x.topic).sort((a, b) => a.due - b.due);
}

// Thống kê "Vì sao sai?" do học sinh tự chọn
export const ERR_TYPES = [
  ['tinh', '🔢 Tính nhầm'],
  ['dau', '➖ Nhầm dấu, nhầm quy tắc'],
  ['cong-thuc', '📐 Chưa nhớ công thức'],
  ['de', '👀 Đọc sai đề'],
  ['cach', '🤔 Chưa biết cách làm'],
];
export function recordErrType(type) {
  const s = store.get('err_stats', {});
  s[type] = (s[type] || 0) + 1;
  store.set('err_stats', s);
}
export const getErrStats = () => store.get('err_stats', {});

// Gợi ý từng bậc: bậc 1 đề cho gì – hỏi gì, bậc 2 nhắc kiến thức, bậc 3 gợi bước đầu (không đưa lời giải)
export function firstStep(sol) {
  const s = String(sol || '');
  const parts = s.split(/⇒|→|\. (?=[A-ZÀ-Ỹ])/);
  if (parts.length < 2) return '';
  const p = parts[0].trim();
  return p.length > 4 ? p : '';
}

// Luyện trộn: lấy bộ sinh đề (cấp 2) của các chương em đã học trong khối lớp, xen kẽ nhau
export function learnedTopics(g) {
  const done = store.get('done_lessons', {});
  return ALL.filter((c) => c.g === g && (store.get('best:' + c.id, 0) > 0 || store.get('lvl:' + c.id, 0) > 0
    || Array.from({ length: c.b[1] - c.b[0] + 1 }, (_, i) => `${c.g}-${c.b[0] + i}`).some((k) => done[k])));
}
export function mixedRefs(g, n = 10) {
  let topics = learnedTopics(g);
  const fallback = topics.length < 2;
  if (fallback) topics = ALL.filter((c) => c.g === g);
  const pool = [];
  topics.forEach((c) => getGeneratorsByLevel(c, 2).forEach((_, k) => pool.push(`t|${c.id}|2|${k}`)));
  const out = [];
  let last = '';
  for (let i = 0; i < n && pool.length; i++) {
    let r, tries = 0;
    do { r = pool[Math.floor(Math.random() * pool.length)]; tries++; } while (refTopic(r).id === last && tries < 12);
    out.push(r); last = refTopic(r).id;
  }
  return { refs: out, fallback, topics };
}
