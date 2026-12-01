// Tiện ích dùng chung và lưu trữ theo tài khoản học sinh
export const fm = (x, d = 2) => {
  if (!isFinite(x)) return '—';
  let s = (Math.round(x * 10 ** d) / 10 ** d).toString();
  if (s.includes('e')) s = x.toFixed(d);
  return s.replace('-', '−').replace('.', ',');
};
export const piv = (coef, d = 2) => `${coef === 1 ? '' : fm(coef, 3)}π ≈ ${fm(coef * Math.PI, d)}`;
export const frac = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
export const sq = (x) => `√<span class="ov">${x}</span>`;
export const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
export const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
export const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function parseNum(s) {
  s = String(s).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.').replace(/°|%|cm|π/g, '');
  if (!s) return NaN;
  const m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (m) return +m[2] === 0 ? NaN : +m[1] / +m[2];
  return /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN;
}

export function numOk(input, ans, tol = 0) {
  const x = parseNum(input);
  if (!isFinite(x)) return null;
  if (Math.abs(x - ans) <= 1e-6 + tol) return true;
  const dec = (String(input).replace(/−/g, '-').split(/[.,]/)[1] || '').length;
  if (dec >= 2 && !String(input).includes('/')) return Math.abs(Math.round(ans * 10 ** dec) / 10 ** dec - x) < 1e-9;
  return false;
}

// Lưu trữ phân tách theo từng học sinh đang đăng nhập (hoặc 'guest')
let activeUid = (() => {
  try { return localStorage.getItem('ht3d:cur_uid') || ''; } catch (e) { return ''; }
})();

export const getActiveUid = () => activeUid;
export const setActiveUid = (uid) => {
  activeUid = uid || '';
  try {
    if (activeUid) localStorage.setItem('ht3d:cur_uid', activeUid);
    else localStorage.removeItem('ht3d:cur_uid');
  } catch (e) { /* bỏ qua */ }
};

const keyOf = (k) => (activeUid ? `ht3d:u:${activeUid}:${k}` : `ht3d:${k}`);

export const store = {
  get(k, def) {
    try {
      const v = localStorage.getItem(keyOf(k));
      return v == null ? def : JSON.parse(v);
    } catch (e) { return def; }
  },
  set(k, v) {
    try { localStorage.setItem(keyOf(k), JSON.stringify(v)); } catch (e) { /* bỏ qua */ }
  },
  rawGet(k, def) {
    try {
      const v = localStorage.getItem('ht3d:' + k);
      return v == null ? def : JSON.parse(v);
    } catch (e) { return def; }
  },
  rawSet(k, v) {
    try { localStorage.setItem('ht3d:' + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ }
  },
};