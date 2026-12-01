// Công cụ tạo câu hỏi
import { fm, frac, gcd, lcm, ri, pick, shuffle } from './util.js';
export { fm, frac, gcd, ri, pick, shuffle };
export { lcm, sq } from './util.js';
export const p = (x) => (x < 0 ? `(${fm(x)})` : fm(x));
// phân số rút gọn có dấu
export const fr = (a, b) => {
  if (b < 0) { a = -a; b = -b; }
  const g = gcd(a, b) || 1; a /= g; b /= g;
  if (b === 1) return fm(a);
  return (a < 0 ? '−' : '') + frac(Math.abs(a), b);
};
export const pfr = (a, b) => (a * b < 0 ? `(${fr(a, b)})` : fr(a, b));
export const nz = (a, b) => { let x; do x = ri(a, b); while (x === 0); return x; };
export const Q = (q, ans, sol, o = {}) => ({ type: 'num', q, ans, sol, ...o });
export const PI = (q, coef, sol) => ({ type: 'num', pi: true, q: q + '<div class="hint">Nhập hệ số của π (ví dụ kết quả là 24π thì nhập 24).</div>', ans: coef, sol });
export const MC = (q, opts, sol) => { const order = shuffle(opts.map((_, i) => i)); return { type: 'mc', q, choices: order.map((i) => opts[i]), ans: order.indexOf(0), sol }; };
export const PAIR = (q, x, y, sol) => ({ type: 'pair', q, ans: [x, y], sol });
// đơn thức đẹp: 3x², −x, 1
export const mono = (c, v = 'x', e = 1, first = false) => {
  if (c === 0) return '';
  const s = c < 0 ? '−' : first ? '' : '+', a = Math.abs(c);
  const coef = a === 1 && e > 0 ? '' : fm(a);
  const vv = e === 0 ? '' : e === 1 ? v : `${v}<sup>${e}</sup>`;
  return (first ? s : ` ${s} `) + coef + vv;
};
export const poly = (cs, v = 'x') => { // cs: [[coef, exp], ...]
  let out = '', first = true;
  cs.forEach(([c, e]) => { if (!c) return; out += mono(c, v, e, first); first = false; });
  return out || '0';
};
export const sup = (n) => `<sup>${n}</sup>`;
export const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29]];

// phân số rút gọn, không nguyên (mẫu > 1)
export const red = (a, b) => { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; return [a / g, b / g]; };
export const nf = (lo, hi, dlo, dhi) => { let a, b; do { [a, b] = red(nz(lo, hi), ri(dlo, dhi)); } while (b === 1); return [a, b]; };
export const fracS = (a, b) => (a < 0 ? '−' : '') + frac(Math.abs(a), b);
// lời giải cộng/trừ phân số: quy đồng mẫu chung nhỏ nhất
export const addSol = (a, b, c, d, op) => {
  const L = lcm(b, d), A = a * (L / b), Cc = c * (L / d), R = op === '+' ? A + Cc : A - Cc;
  const two = Cc < 0 ? `(${fracS(Cc, L)})` : fracS(Cc, L), g = gcd(R, L) || 1;
  return `Quy đồng mẫu ${L}: ${fracS(A, L)} ${op} ${two} = ${fracS(R, L)}${g > 1 && R ? ' = ' + fr(R, L) : ''}.`;
};