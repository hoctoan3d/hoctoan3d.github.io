// Gộp chi tiết 151 bài học (Lớp 6–9) và tiện ích truy xuất theo chương
import { LESSONS_A } from './lessons-a.js';
import { LESSONS_B } from './lessons-b.js';

export const LESSONS = { ...LESSONS_A, ...LESSONS_B };

export function getLessonData(c, lessonIdx = 0) {
  const num = c.b[0] + lessonIdx;
  const key = `${c.g}-${num}`;
  const data = LESSONS[key];
  return {
    key,
    num,
    title: c.l[lessonIdx] || `Bài ${num}`,
    th: data?.th || c.th,
    ex: data?.ex || c.ex,
    err: data?.err || c.tip,
    mini: data?.mini || c.gen.slice(0, 2),
  };
}