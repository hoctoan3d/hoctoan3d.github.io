// Mô hình 2D (phần 2): hình học và hàm số
import { fm, frac, sq } from './util.js';

const N = (x, d = 2) => fm(x, d);
const D = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
const deg = (A, O, B) => { const u = [A[0] - O[0], A[1] - O[1]], v = [B[0] - O[0], B[1] - O[1]]; const c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1); return (Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI; };
const mid = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const P2 = (p) => [p.x, p.y];
const foot = (P, A, B) => { const d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return [A[0] + d[0] * t, A[1] + d[1] * t]; };
const onCircle = (R, c = [0, 0]) => (x, y) => { const a = Math.atan2(y - c[1], x - c[0]); return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]; };

export const W2 = {
  'song-song': { name: 'Hai đường thẳng song song', init(C) {
    const B = C.board({ x: [-6, 6], y: [-4.5, 4.5], grid: 0 });
    let tb = 0, tc = 62, pair = 0;
    C.slider('Độ nghiêng của đường b (0 = song song)', -25, 25, 1, tb, (v) => { tb = v; B.redraw(); });
    C.slider('Góc của cát tuyến c', 35, 145, 1, tc, (v) => { tc = v; B.redraw(); });
    C.select('Cặp góc', ['So le trong', 'Đồng vị', 'Trong cùng phía'], 0, (i) => { pair = i; B.redraw(); });
    B.draw = (g) => {
      const r = Math.PI / 180, dc = [Math.cos(tc * r), Math.sin(tc * r)], db = [Math.cos(tb * r), Math.sin(tb * r)];
      const A = [2 * dc[0] / dc[1], 2], t = -2 / (dc[1] - dc[0] * Math.tan(tb * r)), Bp = [t * dc[0], t * dc[1]];
      g.inf([0, 2], [1, 2], { c: '#4f8cff', w: 3 }); g.inf([0, -2], [db[0], -2 + db[1]], { c: '#e8590c', w: 3 }); g.inf([0, 0], dc, { c: '#555', w: 2 });
      g.text('a', [5.5, 2], { dy: -12, c: '#4f8cff', bold: 1 }); g.text('b', [5.5, -2 + 5.5 * Math.tan(tb * r)], { dy: -12, c: '#e8590c', bold: 1 }); g.text('c', [A[0] + dc[0] * 2, A[1] + dc[1] * 2], { dx: 12, bold: 1 });
      const R = (P, d) => [P[0] + d[0], P[1] + d[1]], neg = (d) => [-d[0], -d[1]];
      const rays = (P, d) => [R(P, d), R(P, dc), R(P, neg(d)), R(P, neg(dc))];
      const ra = rays(A, [1, 0]), rb = rays(Bp, db);
      const [hlA, hlB] = [[[2, 0], [3, 1]], [[0, 0], [2, 2]], [[2, 1], [3, 0]]][pair][0];
      const ang = (P, rr, i, hl) => g.angle(rr[i], P, rr[(i + 1) % 4], { r: hl ? 34 : 22, c: hl ? '#d6336c' : '#99a', fill: hl ? 'rgba(214,51,108,.2)' : null, label: hl ? undefined : false });
      let va = 0, vb = 0;
      for (let i = 0; i < 4; i++) { const x = ang(A, ra, i, hlA === i); const y = ang(Bp, rb, i, hlB === i); if (hlA === i) va = x; if (hlB === i) vb = y; }
      g.dot(A, { r: 5 }); g.dot(Bp, { r: 5 }); g.text('A', A, { dx: -14, dy: -12, bold: 1 }); g.text('B', Bp, { dx: -14, dy: 14, bold: 1 });
      const x = Math.round(va), y = Math.round(vb), par = tb === 0, nm = ['so le trong', 'đồng vị', 'trong cùng phía'][pair];
      C.info(`<div class="fx">Hai góc ${nm}: ${x}° và ${y}°${pair === 2 ? ` · tổng = ${x + y}°` : ''}</div><p>${par ? `<b>a // b</b> nên hai góc ${nm} ${pair === 2 ? '<b>bù nhau</b> (tổng 180°)' : '<b>bằng nhau</b>'}.` : `a và b <b>không song song</b> nên ${pair === 2 ? 'tổng hai góc khác 180°' : 'hai góc này không bằng nhau'}. Kéo thanh trượt độ nghiêng về 0.`}</p><p>Dấu hiệu nhận biết: nếu đường thẳng c cắt a, b tạo ra một cặp góc so le trong (hoặc đồng vị) bằng nhau thì a // b.</p>`);
    };
    B.redraw();
  } },

  'tam-giac': { name: 'Tam giác và các đường đặc biệt', init(C, P0) {
    const B = C.board({ x: [-6, 6], y: [-4, 4.6], grid: 1 });
    const A = B.pt(-1, 3.2, { name: 'A', snap: 0.25 }), Bq = B.pt(-4, -2.5, { name: 'B', snap: 0.25 }), Cq = B.pt(4, -2.5, { name: 'C', snap: 0.25 });
    const on = { goc: true, tt: false, pg: false, tr: false, cao: false, ngt: false, nt: false, ...(P0 && P0.on) };
    [['goc', 'Số đo góc'], ['tt', 'Trung tuyến → trọng tâm G'], ['pg', 'Phân giác → điểm I'], ['tr', 'Trung trực → điểm O'], ['cao', 'Đường cao → trực tâm H'], ['ngt', 'Đường tròn ngoại tiếp'], ['nt', 'Đường tròn nội tiếp']].forEach(([k, t]) => C.check(t, on[k], (v) => { on[k] = v; B.redraw(); }));
    B.draw = (g) => {
      const a = P2(A), b = P2(Bq), c = P2(Cq), la = D(b, c), lb = D(a, c), lc = D(a, b);
      g.poly([a, b, c], { fill: 'rgba(79,140,255,.18)', c: '#1d4ed8', w: 2.5 });
      const dd = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
      if (Math.abs(dd) < 1e-6) { C.info('<p>Ba điểm thẳng hàng: không tạo thành tam giác.</p>'); return; }
      const s2 = (p) => p[0] ** 2 + p[1] ** 2;
      const O = [(s2(a) * (b[1] - c[1]) + s2(b) * (c[1] - a[1]) + s2(c) * (a[1] - b[1])) / dd, (s2(a) * (c[0] - b[0]) + s2(b) * (a[0] - c[0]) + s2(c) * (b[0] - a[0])) / dd];
      const G = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3], H = [a[0] + b[0] + c[0] - 2 * O[0], a[1] + b[1] + c[1] - 2 * O[1]];
      const per = la + lb + lc, I = [(la * a[0] + lb * b[0] + lc * c[0]) / per, (la * a[1] + lb * b[1] + lc * c[1]) / per];
      const S = Math.abs(dd) / 4, r = (2 * S) / per;
      if (on.tt) { [[a, b, c], [b, c, a], [c, a, b]].forEach(([p, q, s]) => g.line(p, mid(q, s), { c: '#2b8a3e', w: 1.5 })); g.dot(G, { r: 5, c: '#2b8a3e' }); g.text('G', G, { dx: 12, dy: -10, c: '#2b8a3e', bold: 1 }); }
      if (on.pg) { [[a, b, c, lb, lc], [b, c, a, lc, la], [c, a, b, la, lb]].forEach(([p, q, s, l1, l2]) => g.line(p, [(l1 * q[0] + l2 * s[0]) / (l1 + l2), (l1 * q[1] + l2 * s[1]) / (l1 + l2)], { c: '#9b6cff', w: 1.5 })); g.dot(I, { r: 5, c: '#9b6cff' }); g.text('I', I, { dx: 10, dy: 12, c: '#9b6cff', bold: 1 }); }
      if (on.tr) { [[a, b], [b, c], [c, a]].forEach(([p, q]) => { const m = mid(p, q); g.inf(m, [m[0] - (q[1] - p[1]), m[1] + (q[0] - p[0])], { c: '#e8590c', w: 1, dash: 1 }); }); g.dot(O, { r: 5, c: '#e8590c' }); g.text('O', O, { dx: 12, dy: 12, c: '#e8590c', bold: 1 }); }
      if (on.cao) { [[a, b, c], [b, c, a], [c, a, b]].forEach(([p, q, s]) => { const f = foot(p, q, s); g.line(p, f, { c: '#d6336c', w: 1.5 }); g.inf(q, s, { c: '#d6336c', w: 0.6, dash: 1 }); }); g.dot(H, { r: 5, c: '#d6336c' }); g.text('H', H, { dx: -12, dy: -10, c: '#d6336c', bold: 1 }); }
      if (on.ngt) { g.circle(O, D(O, a), { c: '#e8590c', w: 2 }); g.dot(O, { r: 4, c: '#e8590c' }); }
      if (on.nt) { g.circle(I, r, { c: '#9b6cff', w: 2 }); g.dot(I, { r: 4, c: '#9b6cff' }); }
      const A1 = deg(b, a, c), B1 = deg(a, b, c), C1 = deg(a, c, b);
      if (on.goc) { g.angle(b, a, c, { r: 26 }); g.angle(c, b, a, { r: 26 }); g.angle(a, c, b, { r: 26 }); }
      const mx = Math.max(A1, B1, C1), kind = Math.abs(mx - 90) < 0.5 ? 'vuông' : mx > 90 ? 'tù' : 'nhọn';
      const eq = (x, y) => Math.abs(x - y) < 0.02, side = eq(la, lb) && eq(lb, lc) ? 'đều' : eq(la, lb) || eq(lb, lc) || eq(la, lc) ? 'cân' : '';
      const lines = [];
      if (on.tt) lines.push('Ba trung tuyến đồng quy tại trọng tâm G, AG = ⅔ trung tuyến AM.');
      if (on.pg) lines.push('Ba phân giác đồng quy tại I, I cách đều ba cạnh (tâm đường tròn nội tiếp).');
      if (on.tr) lines.push('Ba trung trực đồng quy tại O, O cách đều ba đỉnh: OA = OB = OC (tâm đường tròn ngoại tiếp).');
      if (on.cao) lines.push('Ba đường cao đồng quy tại trực tâm H.');
      C.info(`<div class="fx">∠A + ∠B + ∠C = ${Math.round(A1)}° + ${Math.round(B1)}° + ${Math.round(C1)}° = <b>180°</b></div>
        <div class="fx">AB = ${N(lc)} · AC = ${N(lb)} · BC = ${N(la)}</div>
        <p>Tam giác <b>${kind}${side ? ', ' + side : ''}</b>. Bất đẳng thức tam giác: AB + AC = ${N(lc + lb)} > BC = ${N(la)}.</p>
        <p>Trong tam giác, cạnh lớn nhất đối diện với góc lớn nhất.</p>${on.ngt ? `<div class="fx">R = OA ≈ ${N(D(O, a))}</div>` : ''}${on.nt ? `<div class="fx">r ≈ ${N(r)}</div>` : ''}${lines.map((l) => `<p>• ${l}</p>`).join('')}<p class="muted">Kéo các đỉnh A, B, C để thay đổi tam giác.</p>`);
    };
    B.redraw();
  } },

  'do-thi': { name: 'Đồ thị hàm số', init(C, P0) {
    C.modes(['y = ax', 'y = a/x', 'y = ax + b', 'Hệ hai phương trình', 'y = ax²', 'y = ax² + bx + c'], (m) => {
      const B = C.board({ x: [-6.5, 6.5], y: [-5.5, 5.5], grid: 1, axes: true });
      const v = { a: m === 1 ? 4 : m === 4 ? 0.5 : m === 5 ? 1 : 2, b: m === 5 ? -2 : 1, c: -3, a1: 1, b1: 1, c1: 3, a2: 1, b2: -1, c2: 1 };
      const sl = (k, label, lo, hi, st = 0.5) => C.slider(label, lo, hi, st, v[k], (x) => { v[k] = x; B.redraw(); });
      if (m === 0 || m === 1) sl('a', m ? 'Hệ số a (x·y = a)' : 'Hệ số tỉ lệ a', -6, 6);
      if (m === 2) { sl('a', 'Hệ số góc a', -4, 4); sl('b', 'Tung độ gốc b', -5, 5); }
      if (m === 3) { ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'].forEach((k) => sl(k, (k[0] === 'a' ? 'a' : k[0] === 'b' ? 'b' : 'c') + k[1], -5, 5, 1)); }
      if (m === 4) sl('a', 'Hệ số a', -3, 3, 0.25);
      if (m === 5) { sl('a', 'a', -3, 3, 0.25); sl('b', 'b', -6, 6, 0.5); sl('c', 'c', -6, 6, 0.5); }
      const f = (x) => m === 0 ? v.a * x : m === 1 ? v.a / x : m === 2 ? v.a * x + v.b : m === 4 ? v.a * x * x : v.a * x * x + v.b * x + v.c;
      const M = m === 3 ? null : B.pt(m === 1 ? 2 : 1, 0, { name: 'M', c: '#d6336c', fix: (x) => { if (m === 1 && Math.abs(x) < 0.2) x = x < 0 ? -0.2 : 0.2; return [x, f(x)]; } });
      const tbl = (xs) => `<table class="tb"><tr><th>x</th>${xs.map((x) => `<td>${N(x)}</td>`).join('')}</tr><tr><th>y</th>${xs.map((x) => `<td>${N(f(x))}</td>`).join('')}</tr></table>`;
      B.draw = (g) => {
        if (M) { M.y = f(M.x); }
        if (m === 3) {
          const ln = (a, b, c, col) => { if (b) g.fn((x) => (c - a * x) / b, { c: col, w: 3 }); else if (a) g.line([c / a, -50], [c / a, 50], { c: col, w: 3 }); };
          ln(v.a1, v.b1, v.c1, '#4f8cff'); ln(v.a2, v.b2, v.c2, '#e8590c');
          const Dt = v.a1 * v.b2 - v.a2 * v.b1, z1 = !v.a1 && !v.b1, z2 = !v.a2 && !v.b2;
          let t;
          if (z1 || z2) t = '<p>Mỗi phương trình cần a, b không đồng thời bằng 0.</p>';
          else if (Dt) { const x = (v.c1 * v.b2 - v.c2 * v.b1) / Dt, y = (v.a1 * v.c2 - v.a2 * v.c1) / Dt; g.dot([x, y], { r: 7, c: '#d6336c' }); g.text(`(${N(x)}; ${N(y)})`, [x, y], { dx: 14, dy: -14, bold: 1, c: '#d6336c', bg: 'rgba(255,255,255,.8)' });
            t = `<p>Hai đường thẳng <b>cắt nhau</b> nên hệ có <b>nghiệm duy nhất</b>:</p><div class="fx">(x; y) = (${N(x)}; ${N(y)})</div>`; }
          else { const same = v.a1 * v.c2 === v.a2 * v.c1 && v.b1 * v.c2 === v.b2 * v.c1; t = same ? '<p>Hai đường thẳng <b>trùng nhau</b>: hệ có <b>vô số nghiệm</b>.</p>' : '<p>Hai đường thẳng <b>song song</b>: hệ <b>vô nghiệm</b>.</p>'; }
          const eqs = (a, b, c) => `${N(a)}x ${b < 0 ? '−' : '+'} ${N(Math.abs(b))}y = ${N(c)}`;
          C.info(`<div class="fx" style="color:#1d4ed8">${eqs(v.a1, v.b1, v.c1)}</div><div class="fx" style="color:#c2410c">${eqs(v.a2, v.b2, v.c2)}</div>${t}<p>Mỗi phương trình ax + by = c có đồ thị là một đường thẳng; nghiệm của hệ là giao điểm của hai đường thẳng.</p>`);
          return;
        }
        if ((m === 4 || m === 5) && !v.a) { C.info('<p>Hệ số a phải khác 0.</p>'); return; }
        g.fn(f, { c: '#1d4ed8', w: 3 });
        if (M) { g.line([M.x, 0], [M.x, M.y], { dash: 1, c: '#d6336c', w: 1 }); g.line([0, M.y], [M.x, M.y], { dash: 1, c: '#d6336c', w: 1 }); g.text(`(${N(M.x)}; ${N(M.y)})`, [M.x, M.y], { dx: 16, dy: 16, c: '#d6336c', bold: 1, align: 'left', bg: 'rgba(255,255,255,.8)' }); }
        let t = '';
        if (m === 0) t = `<p>y tỉ lệ thuận với x theo hệ số <b>${N(v.a)}</b>: ${frac('y', 'x')} = ${N(v.a)}. Đồ thị là đường thẳng đi qua gốc O.</p>${tbl([-2, -1, 1, 2, 3])}`;
        if (m === 1) t = `<p>y tỉ lệ nghịch với x theo hệ số <b>${N(v.a)}</b>: x·y = ${N(v.a)}. Khi x tăng gấp đôi thì y giảm một nửa. Không có giá trị tại x = 0 (mẫu bằng 0).</p>${tbl([-2, -1, 1, 2, 4])}`;
        if (m === 2) { t = `<p>Hệ số góc a = ${N(v.a)}: ${v.a > 0 ? 'đường thẳng đi lên (hàm đồng biến)' : v.a < 0 ? 'đường thẳng đi xuống (hàm nghịch biến)' : 'đường thẳng nằm ngang'}.</p><div class="fx">Cắt trục tung tại (0; ${N(v.b)})</div>${v.a ? `<div class="fx">Cắt trục hoành tại (${N(-v.b / v.a)}; 0)</div>` : ''}`; g.dot([0, v.b], { r: 5, c: '#2b8a3e' }); if (v.a) g.dot([-v.b / v.a, 0], { r: 5, c: '#2b8a3e' }); }
        if (m === 4) t = `<p>Đồ thị là một <b>parabol</b> đỉnh O, nhận trục Oy làm trục đối xứng. a ${v.a > 0 ? '> 0: parabol quay lên, O là điểm thấp nhất' : '< 0: parabol quay xuống, O là điểm cao nhất'}.</p>${tbl([-2, -1, 0, 1, 2])}`;
        if (m === 5) { const dl = v.b * v.b - 4 * v.a * v.c, xs = dl >= 0 ? [(-v.b - Math.sqrt(dl)) / (2 * v.a), (-v.b + Math.sqrt(dl)) / (2 * v.a)] : [];
          xs.forEach((x) => g.dot([x, 0], { r: 7, c: '#2b8a3e' }));
          t = `<div class="fx">Δ = b² − 4ac = ${N(v.b)}² − 4·${N(v.a)}·${N(v.c)} = <b>${N(dl)}</b></div><p>${dl > 0 ? `Δ > 0: phương trình ax² + bx + c = 0 có <b>hai nghiệm phân biệt</b> x₁ ≈ ${N(xs[0])}, x₂ ≈ ${N(xs[1])} (parabol cắt trục hoành tại 2 điểm).` : dl === 0 ? `Δ = 0: <b>nghiệm kép</b> x = ${N(-v.b / (2 * v.a))} (parabol tiếp xúc trục hoành).` : 'Δ < 0: phương trình <b>vô nghiệm</b> (parabol không cắt trục hoành).'}</p>${dl >= 0 ? `<div class="fx">Viète: x₁ + x₂ = ${frac('−b', 'a')} = ${N(-v.b / v.a)} · x₁x₂ = ${frac('c', 'a')} = ${N(v.c / v.a)}</div>` : ''}`; }
        C.info(t + '<p class="muted">Kéo điểm M để di chuyển trên đồ thị.</p>');
      };
      B.redraw();
    }, P0 && P0.mode);
  } },

  'dien-tich': { name: 'Mô hình diện tích cho hằng đẳng thức', init(C, P0) {
    C.modes(['(a + b)²', '(a − b)²', 'a² − b²', '(x + m)(x + n)'], (m) => {
      const B = C.board({ x: [-1, 12], y: [-1, 8], grid: 0 });
      const v = { a: m ? 5 : 4, b: 2 };
      const up = () => { const { a, b } = v; const mx = m === 2 ? a + b + a + 1.5 : a + b + 1; B.setView([-1.2, mx + 0.5], [-1.2, Math.max(a, a + (m === 0 || m === 3 ? b : 0)) + 1]);
        const t = [`(a + b)² = a² + 2ab + b²<br>(${N(a)} + ${N(b)})² = ${N(a * a)} + ${N(2 * a * b)} + ${N(b * b)} = <b>${N((a + b) ** 2)}</b>`,
          `(a − b)² = a² − 2ab + b²<br>(${N(a)} − ${N(b)})² = ${N(a * a)} − ${N(2 * a * b)} + ${N(b * b)} = <b>${N((a - b) ** 2)}</b>`,
          `a² − b² = (a + b)(a − b)<br>${N(a * a)} − ${N(b * b)} = ${N(a + b)}·${N(a - b)} = <b>${N(a * a - b * b)}</b>`,
          `(x + m)(x + n) = x² + (m + n)x + mn<br>Với x = ${N(a)}, m = ${N(b)}, n = 1: ${N(a + b)}·${N(a + 1)} = <b>${N((a + b) * (a + 1))}</b>`][m];
        const p = [`Hình vuông cạnh a + b gồm: 1 hình vuông a² (đỏ), 2 hình chữ nhật ab (xanh lá), 1 hình vuông b² (xanh dương).`,
          `Từ hình vuông a² bỏ đi 2 dải a×b. Phần góc b² bị bỏ 2 lần nên phải cộng lại 1 lần.`,
          `Cắt hình vuông nhỏ b² khỏi a². Phần còn lại (hình chữ L) cắt ra ghép thành hình chữ nhật (a + b) × (a − b) ở bên phải.`,
          `Hình chữ nhật cạnh x + m và x + n gồm x², mx, nx và mn.`][m];
        C.info(`<div class="fx">${t}</div><p>${p}</p>`); B.redraw(); };
      C.slider(m === 3 ? 'x' : 'a', 1, 7, 0.5, v.a, (x) => { v.a = x; if (m && m < 3 && v.b >= v.a) v.b = v.a - 0.5; up(); });
      C.slider(m === 3 ? 'm' : 'b', 0.5, 4, 0.5, v.b, (x) => { v.b = m && m < 3 ? Math.min(x, v.a - 0.5) : x; up(); });
      const R = (g, x, y, w, h, fill, lab) => { g.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { fill, c: '#1d2b4f', w: 1.5 }); if (lab) g.text(lab, [x + w / 2, y + h / 2], { bold: 1, size: 14 }); };
      B.draw = (g) => { const { a, b } = v;
        if (m === 0) { R(g, 0, 0, a, a, '#ffadad', 'a²'); R(g, a, 0, b, a, '#b9fbc0', 'ab'); R(g, 0, a, a, b, '#b9fbc0', 'ab'); R(g, a, a, b, b, '#a0c4ff', 'b²'); g.text('a', [a / 2, 0], { dy: 14 }); g.text('b', [a + b / 2, 0], { dy: 14 }); }
        if (m === 1) { const c = a - b; R(g, 0, 0, a, a, '#fff'); R(g, 0, 0, c, c, '#ffadad', '(a−b)²'); R(g, c, 0, b, a, 'rgba(185,251,192,.8)', 'ab'); R(g, 0, c, a, b, 'rgba(185,251,192,.6)', ''); R(g, c, c, b, b, '#a0c4ff', 'b²'); g.text('ab', [c / 2, c + b / 2], { bold: 1 }); g.text('a', [a / 2, 0], { dy: 14 }); }
        if (m === 2) { const c = a - b; R(g, 0, 0, a, c, '#ffd6a5', ''); R(g, 0, c, c, b, '#ffadad', ''); R(g, c, c, b, b, '#eee', 'b²'); g.poly([[c, c], [a, c], [a, a], [c, a]], { dash: 1, c: '#999' });
          const X = a + 1.5; R(g, X, 0, a, c, '#ffd6a5', ''); R(g, X + a, 0, b, c, '#ffadad', ''); g.text('a + b', [X + (a + b) / 2, c], { dy: -12, bold: 1 }); g.text('a − b', [X, c / 2], { dx: -22, bold: 1 }); g.text('a', [a / 2, 0], { dy: 14 }); }
        if (m === 3) { R(g, 0, 0, a, a, '#ffadad', 'x²'); R(g, a, 0, b, a, '#b9fbc0', 'mx'); R(g, 0, a, a, 1, '#fdffb6', 'nx'); R(g, a, a, b, 1, '#a0c4ff', 'mn'); g.text('x', [a / 2, 0], { dy: 14 }); g.text('m', [a + b / 2, 0], { dy: 14 }); g.text('n = 1', [0, a + 0.5], { dx: -26 }); }
      };
      up();
    }, P0 && P0.mode);
  } },

  'tu-giac': { name: 'Nhận biết tứ giác', init(C) {
    const B = C.board({ x: [-6, 6], y: [-4, 4.5], grid: 1 });
    const P = [[-3, -2], [3, -2], [4, 2], [-2, 2]].map((q, i) => B.pt(q[0], q[1], { name: 'ABCD'[i], snap: 0.5 }));
    let diag = true;
    const pre = { 'Hình vuông': [[-2, -2], [2, -2], [2, 2], [-2, 2]], 'Hình chữ nhật': [[-3.5, -2], [3.5, -2], [3.5, 2], [-3.5, 2]], 'Hình thoi': [[0, -3], [2.5, 0], [0, 3], [-2.5, 0]], 'Hình bình hành': [[-3, -2], [2, -2], [3.5, 2], [-1.5, 2]], 'Hình thang cân': [[-4, -2], [4, -2], [2, 2], [-2, 2]] };
    const row = C.html('<div class="chips small"></div>');
    Object.entries(pre).forEach(([k, q]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = k; b.onclick = () => { q.forEach((p, i) => { P[i].x = p[0]; P[i].y = p[1]; }); B.redraw(); }; row.appendChild(b); });
    C.check('Vẽ hai đường chéo', true, (v) => { diag = v; B.redraw(); });
    B.draw = (g) => {
      const p = P.map(P2), e = 1e-6;
      g.poly(p, { fill: 'rgba(79,140,255,.2)', c: '#1d4ed8', w: 2.5 });
      if (diag) { g.line(p[0], p[2], { dash: 1, c: '#e8590c' }); g.line(p[1], p[3], { dash: 1, c: '#e8590c' }); }
      const ang = p.map((q, i) => deg(p[(i + 3) % 4], q, p[(i + 1) % 4]));
      p.forEach((q, i) => g.angle(p[(i + 1) % 4], q, p[(i + 3) % 4], { r: 20, c: '#d6336c' }));
      const v = (i) => [p[(i + 1) % 4][0] - p[i][0], p[(i + 1) % 4][1] - p[i][1]], cr = (u, w) => u[0] * w[1] - u[1] * w[0], dt = (u, w) => u[0] * w[0] + u[1] * w[1];
      const L = [0, 1, 2, 3].map((i) => Math.hypot(...v(i))), eq = (x, y) => Math.abs(x - y) < 1e-6;
      const par1 = Math.abs(cr(v(0), v(2))) < e, par2 = Math.abs(cr(v(1), v(3))) < e;
      const right = dt(v(0), v(1)) === 0 || Math.abs(dt(v(0), v(1))) < e, allEq = L.every((x) => eq(x, L[0]));
      const d1 = D(p[0], p[2]), d2 = D(p[1], p[3]), sum = ang.reduce((s, x) => s + x, 0), convex = Math.abs(sum - 360) < 0.5;
      let t, why;
      if (!convex) { t = 'Tứ giác không lồi'; why = 'Hãy kéo các đỉnh theo đúng thứ tự A → B → C → D.'; }
      else if (par1 && par2) {
        if (right && allEq) { t = 'Hình vuông'; why = 'Bốn cạnh bằng nhau và có một góc vuông (vừa là hình chữ nhật vừa là hình thoi).'; }
        else if (right) { t = 'Hình chữ nhật'; why = 'Hình bình hành có một góc vuông. Hai đường chéo bằng nhau.'; }
        else if (allEq) { t = 'Hình thoi'; why = 'Bốn cạnh bằng nhau. Hai đường chéo vuông góc với nhau.'; }
        else { t = 'Hình bình hành'; why = 'Các cạnh đối song song. Hai đường chéo cắt nhau tại trung điểm mỗi đường.'; }
      } else if (par1 || par2) {
        const rt = [0, 1, 2, 3].some((i) => Math.abs(ang[i] - 90) < 0.5);
        if (eq(d1, d2)) { t = 'Hình thang cân'; why = 'Hình thang có hai đường chéo bằng nhau (hai góc kề một đáy bằng nhau).'; }
        else if (rt) { t = 'Hình thang vuông'; why = 'Hình thang có một góc vuông.'; }
        else { t = 'Hình thang'; why = 'Có một cặp cạnh đối song song.'; }
      } else { t = 'Tứ giác'; why = 'Không có cặp cạnh đối nào song song.'; }
      C.info(`<div class="big2">${t}</div><p>${why}</p><div class="fx">∠A + ∠B + ∠C + ∠D = ${ang.map((x) => Math.round(x) + '°').join(' + ')} = <b>${Math.round(sum)}°</b></div><div class="fx">AB = ${N(L[0])} · BC = ${N(L[1])} · CD = ${N(L[2])} · DA = ${N(L[3])}</div><div class="fx">Đường chéo AC = ${N(d1)} · BD = ${N(d2)}</div><p class="muted">Kéo các đỉnh (bám theo lưới ô vuông) hoặc chọn hình mẫu.</p>`);
    };
    B.redraw();
  } },

  thales: { name: 'Định lí Thalès', init(C, P0) {
    C.modes(['Định lí Thalès', 'Đường phân giác'], (m) => {
      const B = C.board({ x: [-6, 6], y: [-3.5, 4.5], grid: 0 });
      const A = B.pt(-1, 3.5, { name: 'A' }), Bq = B.pt(-5, -2.5, { name: 'B' }), Cq = B.pt(5, -2.5, { name: 'C' });
      let k = 0.4;
      if (m === 0) C.slider('Tỉ số k = AM/AB', 0.1, 0.9, 0.05, k, (v) => { k = v; B.redraw(); });
      B.draw = (g) => { const a = P2(A), b = P2(Bq), c = P2(Cq);
        g.poly([a, b, c], { fill: 'rgba(79,140,255,.15)', c: '#1d4ed8', w: 2.5 });
        if (m === 0) { const M = lerp(a, b, k), Nn = lerp(a, c, k); g.line(M, Nn, { c: '#e8590c', w: 3 }); g.dot(M, { c: '#e8590c' }); g.dot(Nn, { c: '#e8590c' }); g.text('M', M, { dx: -14, bold: 1 }); g.text('N', Nn, { dx: 14, bold: 1 });
          const am = D(a, M), ab = D(a, b), an = D(a, Nn), ac = D(a, c), mn = D(M, Nn), bc = D(b, c), tb = Math.abs(k - 0.5) < 1e-9;
          C.info(`<p>MN // BC (M ∈ AB, N ∈ AC). Theo định lí Thalès:</p><div class="fx">${frac('AM', 'AB')} = ${frac(N(am), N(ab))} = <b>${N(am / ab)}</b></div><div class="fx">${frac('AN', 'AC')} = ${frac(N(an), N(ac))} = <b>${N(an / ac)}</b></div><div class="fx">${frac('MN', 'BC')} = ${frac(N(mn), N(bc))} = <b>${N(mn / bc)}</b></div>${tb ? '<p><b>M, N là trung điểm: MN là đường trung bình</b>, MN // BC và MN = ½BC.</p>' : '<p>Đặt k = 0,5 để thấy đường trung bình của tam giác.</p>'}`); }
        else { const lb = D(a, b), lc = D(a, c), Dp = [(lc * b[0] + lb * c[0]) / (lb + lc), (lc * b[1] + lb * c[1]) / (lb + lc)];
          g.line(a, Dp, { c: '#9b6cff', w: 3 }); g.angle(b, a, Dp, { r: 34, label: false, c: '#9b6cff' }); g.angle(Dp, a, c, { r: 40, label: false, c: '#9b6cff' }); g.dot(Dp, { c: '#9b6cff' }); g.text('D', Dp, { dy: 16, bold: 1 });
          C.info(`<p>AD là tia phân giác của góc A (D ∈ BC). Ta có:</p><div class="fx">${frac('DB', 'DC')} = ${frac(N(D(Dp, b)), N(D(Dp, c)))} = <b>${N(D(Dp, b) / D(Dp, c))}</b></div><div class="fx">${frac('AB', 'AC')} = ${frac(N(lb), N(lc))} = <b>${N(lb / lc)}</b></div><p>Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề.</p>`); }
      };
      B.redraw();
    }, P0 && P0.mode);
  } },

  pytago: { name: 'Định lí Pythagore', init(C) {
    const B = C.board({ x: [-6, 9], y: [-5, 9], grid: 1 });
    let a = 4, b = 3;
    const up = () => { const c = Math.hypot(a, b); B.setView([-b - 1, a + b + 1], [-a - 1, a + b + 1]);
      C.info(`<p>Tam giác ABC vuông tại C, hai cạnh góc vuông a = ${N(a)}, b = ${N(b)}.</p><div class="fx">a² + b² = ${N(a * a)} + ${N(b * b)} = ${N(a * a + b * b)} = c²</div><div class="fx">c = ${sq(N(a * a + b * b))} ${Number.isInteger(c) ? '= <b>' + c + '</b>' : '≈ <b>' + N(c) + '</b>'}</div><p>Diện tích hình vuông dựng trên cạnh huyền bằng tổng diện tích hai hình vuông dựng trên hai cạnh góc vuông. Thử a = 4, b = 3 hoặc a = 8, b = 6: đếm ô vuông để kiểm tra.</p>`); B.redraw(); };
    C.slider('Cạnh góc vuông a', 1, 8, 0.5, a, (v) => { a = v; up(); }); C.slider('Cạnh góc vuông b', 1, 8, 0.5, b, (v) => { b = v; up(); });
    B.draw = (g) => { const Cc = [0, 0], Bb = [a, 0], Aa = [0, b], n = [b, a];
      g.poly([[0, 0], [a, 0], [a, -a], [0, -a]], { fill: 'rgba(79,140,255,.3)', c: '#1d4ed8' }); g.text('a² = ' + N(a * a), [a / 2, -a / 2], { bold: 1 });
      g.poly([[0, 0], [-b, 0], [-b, b], [0, b]], { fill: 'rgba(255,140,66,.35)', c: '#e8590c' }); g.text('b² = ' + N(b * b), [-b / 2, b / 2], { bold: 1 });
      g.poly([Bb, Aa, [Aa[0] + n[0], Aa[1] + n[1]], [Bb[0] + n[0], Bb[1] + n[1]]], { fill: 'rgba(70,201,138,.35)', c: '#2b8a3e' }); g.text('c² = ' + N(a * a + b * b), [(a + b) / 2 + (0) , (a + b) / 2], { bold: 1 });
      g.poly([Cc, Bb, Aa], { fill: '#fff', c: '#1d2b4f', w: 2.5 }); g.angle(Bb, Cc, Aa, { r: 18 });
      g.text('C', Cc, { dx: -10, dy: 12, bold: 1 }); g.text('B', Bb, { dx: 10, dy: 12, bold: 1 }); g.text('A', Aa, { dx: -12, dy: -8, bold: 1 }); };
    up();
  } },

  'luong-giac': { name: 'Tỉ số lượng giác của góc nhọn', init(C) {
    const B = C.board({ x: [-1, 9], y: [-1.5, 7], grid: 0 });
    let al = 35, c = 7; const r = Math.PI / 180;
    const up = () => { const s = Math.sin(al * r), co = Math.cos(al * r);
      C.info(`<p>Tam giác ABC vuông tại A, góc nhọn B = α. Cạnh <b style="color:#d6336c">đối</b> AC, cạnh <b style="color:#1d4ed8">kề</b> AB, cạnh <b style="color:#2b8a3e">huyền</b> BC.</p>
      <div class="fx">sin α = ${frac('đối', 'huyền')} = ${frac(N(c * s), N(c))} ≈ <b>${N(s, 3)}</b></div><div class="fx">cos α = ${frac('kề', 'huyền')} ≈ <b>${N(co, 3)}</b></div>
      <div class="fx">tan α = ${frac('đối', 'kề')} ≈ <b>${N(s / co, 3)}</b> · cot α = ${frac('kề', 'đối')} ≈ <b>${N(co / s, 3)}</b></div>
      <p>Tỉ số lượng giác chỉ phụ thuộc vào góc α, không phụ thuộc độ dài cạnh huyền (thử kéo thanh "cạnh huyền"). Hai góc phụ nhau: sin α = cos(90° − α).</p>`); B.redraw(); };
    const sA = C.slider('Góc α (độ)', 5, 85, 1, al, (v) => { al = v; up(); }); C.slider('Cạnh huyền BC', 3, 8, 0.5, c, (v) => { c = v; up(); });
    const row = C.html('<div class="chips small"></div>');
    [30, 45, 60].forEach((x) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = x + '°'; b.onclick = () => { sA.value = x; sA.dispatchEvent(new Event('input')); }; row.appendChild(b); });
    B.draw = (g) => { const Bp = [0, 0], A = [c * Math.cos(al * r), 0], Cp = [c * Math.cos(al * r), c * Math.sin(al * r)];
      g.poly([Bp, A, Cp], { fill: 'rgba(79,140,255,.12)', c: 'none' });
      g.line(Bp, A, { c: '#1d4ed8', w: 4 }); g.line(A, Cp, { c: '#d6336c', w: 4 }); g.line(Bp, Cp, { c: '#2b8a3e', w: 4 });
      g.angle(Cp, A, Bp, { r: 16 }); g.angle(A, Bp, Cp, { r: 40, label: 'α = ' + al + '°', c: '#e8590c' });
      g.text('B', Bp, { dx: -12, dy: 12, bold: 1 }); g.text('A', A, { dx: 12, dy: 12, bold: 1 }); g.text('C', Cp, { dx: 12, dy: -8, bold: 1 }); };
    up();
  } },

  'duong-tron': { name: 'Đường tròn', init(C, P0) {
    C.modes(['Cung và hình quạt', 'Đường thẳng và đường tròn', 'Hai đường tròn', 'Góc nội tiếp', 'Tứ giác nội tiếp'], (m) => {
      const B = C.board({ x: [-6, 6], y: [-5, 5], grid: 0 });
      if (m === 0) { let R = 3, n = 120;
        const up = () => { C.info(`<div class="fx">Độ dài cung n°: l = ${frac('πRn', '180')} = ${frac(`π·${N(R)}·${n}`, '180')} ≈ <b>${N((Math.PI * R * n) / 180)}</b></div><div class="fx">Diện tích hình quạt: S = ${frac('πR²n', '360')} ≈ <b>${N((Math.PI * R * R * n) / 360)}</b></div><p>Cả đường tròn (360°) dài 2πR ≈ ${N(2 * Math.PI * R)}; hình tròn có diện tích πR² ≈ ${N(Math.PI * R * R)}.</p>`); B.redraw(); };
        C.slider('Bán kính R', 1, 4.5, 0.5, R, (v) => { R = v; up(); }); C.slider('Số đo cung n°', 0, 360, 5, n, (v) => { n = v; up(); });
        B.draw = (g) => { g.circle([0, 0], R, { c: '#1d2b4f' }); if (n) g.sector([0, 0], R, 0, (n * Math.PI) / 180, { fill: 'rgba(255,140,66,.4)', c: '#e8590c' }); g.arc([0, 0], R, 0, (n * Math.PI) / 180, { c: '#d6336c', w: 5 }); g.dot([0, 0]); g.text('O', [0, 0], { dx: -10, dy: 12, bold: 1 }); g.text(n + '°', [0.7 * Math.cos((n * Math.PI) / 360), 0.7 * Math.sin((n * Math.PI) / 360)], { bold: 1, c: '#c2410c' }); };
        up(); }
      if (m === 1) { let d = 2; const R = 3;
        const up = () => { const k = d < R - 1e-9 ? 2 : Math.abs(d - R) < 1e-9 ? 1 : 0; C.info(`<div class="fx">R = 3 · d = ${N(d)}</div><p>${['d > R: đường thẳng và đường tròn <b>không giao nhau</b>.', 'd = R: đường thẳng <b>tiếp xúc</b> đường tròn (là tiếp tuyến, vuông góc với bán kính tại tiếp điểm).', 'd < R: đường thẳng <b>cắt</b> đường tròn tại 2 điểm.'][k]}</p><p>d là khoảng cách từ tâm O đến đường thẳng.</p>`); B.redraw(); };
        C.slider('Khoảng cách d', 0, 5, 0.25, d, (v) => { d = v; up(); });
        B.draw = (g) => { g.circle([0, 0], R, { c: '#1d4ed8', w: 2.5 }); g.line([-6, -d], [6, -d], { c: '#e8590c', w: 3 }); g.line([0, 0], [0, -d], { dash: 1, c: '#d6336c' }); g.text('d', [0, -d / 2], { dx: 10, bold: 1, c: '#d6336c' }); g.dot([0, 0]); g.text('O', [0, 0], { dx: -10, dy: -8, bold: 1 });
          if (d <= R) { const h = Math.sqrt(Math.max(0, R * R - d * d)); g.dot([-h, -d], { r: 6, c: '#2b8a3e' }); g.dot([h, -d], { r: 6, c: '#2b8a3e' }); } };
        up(); }
      if (m === 2) { let R = 3, r = 1.5, d = 3.5;
        const up = () => { const s = R + r, t = Math.abs(R - r); const k = d > s + 1e-9 ? 'ở <b>ngoài nhau</b> (không giao nhau)' : Math.abs(d - s) < 1e-9 ? '<b>tiếp xúc ngoài</b>' : d > t + 1e-9 ? '<b>cắt nhau</b> tại 2 điểm' : Math.abs(d - t) < 1e-9 && d > 0 ? '<b>tiếp xúc trong</b>' : d === 0 ? '<b>đồng tâm</b>' : '<b>đựng nhau</b>';
          C.info(`<div class="fx">R = ${N(R)}, r = ${N(r)}, OO' = d = ${N(d)}</div><p>Hai đường tròn ${k}.</p><p>So sánh d với R + r = ${N(s)} và |R − r| = ${N(t)}.</p>`); B.redraw(); };
        C.slider('Bán kính R', 1, 4, 0.5, R, (v) => { R = v; up(); }); C.slider('Bán kính r', 0.5, 3, 0.5, r, (v) => { r = v; up(); }); C.slider("Khoảng cách tâm d", 0, 7, 0.25, d, (v) => { d = v; up(); });
        B.setView([-5, 9], [-5, 5]);
        B.draw = (g) => { g.circle([0, 0], R, { c: '#1d4ed8', w: 2.5 }); g.circle([d, 0], r, { c: '#e8590c', w: 2.5 }); g.line([0, 0], [d, 0], { dash: 1 }); g.dot([0, 0]); g.dot([d, 0]); g.text('O', [0, 0], { dy: 14, bold: 1 }); g.text("O'", [d, 0], { dy: 14, bold: 1 }); };
        up(); }
      if (m === 3) { const R = 3.6, fx = onCircle(R);
        const A = B.pt(...fx(-3, -2), { name: 'A', fix: fx }), Bq = B.pt(...fx(3, -2), { name: 'B', fix: fx }), M = B.pt(...fx(-1, 3), { name: 'M', fix: fx, c: '#d6336c' });
        B.draw = (g) => { const a = P2(A), b = P2(Bq), mm = P2(M), O = [0, 0];
          g.circle(O, R, { c: '#1d2b4f' });
          const am = Math.atan2(mm[1], mm[0]), aa = Math.atan2(a[1], a[0]), ab = Math.atan2(b[1], b[0]);
          const norm = (x) => ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), s = norm(ab - aa), mIn = norm(am - aa) < s;
          const lo = mIn ? ab : aa, sp = mIn ? 2 * Math.PI - s : s;
          g.sector(O, R, lo, lo + sp, { fill: 'rgba(255,140,66,.18)', c: 'none' }); g.arc(O, R, lo, lo + sp, { c: '#e8590c', w: 5 });
          g.line(mm, a, { c: '#d6336c', w: 2.5 }); g.line(mm, b, { c: '#d6336c', w: 2.5 }); g.line(O, a, { c: '#e8590c', w: 1.5, dash: 1 }); g.line(O, b, { c: '#e8590c', w: 1.5, dash: 1 });
          const ins = deg(a, mm, b); g.angle(a, mm, b, { r: 30 }); g.dot(O); g.text('O', O, { dx: -12, dy: 10, bold: 1 });
          C.info(`<div class="fx">Góc nội tiếp ∠AMB = <b>${N(ins, 1)}°</b></div><div class="fx">Số đo cung AB bị chắn = <b>${N(2 * ins, 1)}°</b> (cung màu cam)</div><p>Góc nội tiếp bằng <b>nửa số đo cung bị chắn</b>. Kéo M trên cung: góc AMB không đổi! Góc nội tiếp chắn nửa đường tròn là góc vuông.</p>`); };
        B.redraw(); }
      if (m === 4) { const R = 3.6, fx = onCircle(R);
        const P = [[-3, -2], [2.5, -2.5], [3, 2], [-1.5, 3.2]].map((q, i) => B.pt(...fx(...q), { name: 'ABCD'[i], fix: fx }));
        B.draw = (g) => { const p = P.map(P2); g.circle([0, 0], R, { c: '#1d2b4f' }); g.poly(p, { fill: 'rgba(79,140,255,.2)', c: '#1d4ed8', w: 2.5 });
          const an = p.map((q, i) => deg(p[(i + 3) % 4], q, p[(i + 1) % 4])); p.forEach((q, i) => g.angle(p[(i + 1) % 4], q, p[(i + 3) % 4], { r: 22 }));
          const ok = Math.abs(an.reduce((s, x) => s + x, 0) - 360) < 0.5;
          C.info(ok ? `<div class="fx">∠A + ∠C = ${N(an[0], 1)}° + ${N(an[2], 1)}° = <b>${N(an[0] + an[2], 1)}°</b></div><div class="fx">∠B + ∠D = <b>${N(an[1] + an[3], 1)}°</b></div><p>Tứ giác nội tiếp đường tròn có tổng hai góc đối bằng <b>180°</b>. Ngược lại, tứ giác có tổng hai góc đối bằng 180° thì nội tiếp được đường tròn.</p>` : '<p>Giữ bốn điểm A, B, C, D theo đúng thứ tự trên đường tròn.</p>'); };
        B.redraw(); }
    }, P0 && P0.mode);
  } },
};