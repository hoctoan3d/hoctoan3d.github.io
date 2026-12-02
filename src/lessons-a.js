// Gộp chi tiết từng bài Lớp 6 (1–43) và Lớp 7 (1–37)
import { LESSONS_A1 } from './lessons-a1.js';
import { LESSONS_A2 } from './lessons-a2.js';
import { LESSONS_A3 } from './lessons-a3.js';
import { LESSONS_A4 } from './lessons-a4.js';

export const LESSONS_A = { ...LESSONS_A1, ...LESSONS_A2, ...LESSONS_A3, ...LESSONS_A4 };