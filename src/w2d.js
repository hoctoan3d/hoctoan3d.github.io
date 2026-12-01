// Mô hình 2D tương tác cho từng chuyên đề
import { makeBoard } from './board.js';
import { fm, frac, sq, gcd, lcm } from './util.js';
import { W2 } from './w2d-b.js';

const N = (x, d = 2) => fm(x, d);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const divs = (k) => { const r = []; for (let d = 1; d <= k; d++) if (k % d === 0) r.push(d); return r; };
export const factor = (k) => {
  if (k < 2) return String(k); const f = []; let n = k;
  for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) f.push(e > 1 ? `${p}<sup>${e}</sup>` : `${p}`); }
  if (n > 1) f.push(String(n)); return f.join('·');
};
const COLS = ['#4f8cff', '#ff8c42', '#46c98a', '#f25f5c', '#9b6cff', '#ffc145', '#2ec4b6', '#e05fa0'];

export const WIDGETS = {
  'truc-so': { name: 'Trục số', init(C) {
    const axis = (g, L, q, step) => {
      g.arrow([-L - 0.3, 0], [L + 0.4, 0], { w: 2 });
      if (q > 1) for (let k = -L * q; k <= L * q; k++) if (k % q) g.line([k / q, -0.1], [k / q, 0.1], { w: 1, c: '#99a' });
      for (let k = -L; k <= L; k++) { g.line([k, -0.2], [k, 0.2], { w: k ? 1.5 : 2.5 }); if (k % step === 0) g.text(N(k), [k, 0], { dy: 22, size: 12 }); }
    };
    C.modes(['Cộng số nguyên', 'Số hữu tỉ', 'Bất phương trình'], (m) => {
      const B = C.board({ x: [-14.6, 14.6], y: [-2, 3.4], grid: 0 });
      if (m === 0) {
        let a = 3, b = -5;
        const up = () => { C.info(`<div class="fx">${N(a)} + (${N(b)}) = <b>${N(a + b)}</b></div><p>Xuất phát từ 0, đi tới a. Cộng với số <b>dương</b> thì đi sang <b>phải</b>, cộng với số <b>âm</b> thì đi sang <b>trái</b> |b| đơn vị.</p><p>Hai số đối nhau (như 5 và −5) cách đều điểm 0.</p>`); B.redraw(); };
        C.slider('Số a', -7, 7, 1, a, (v) => { a = v; up(); }); C.slider('Số b', -7, 7, 1, b, (v) => { b = v; up(); });
        B.draw = (g) => { axis(g, 14, 1, 2);
          if (a) { g.arrow([0, 0.8], [a, 0.8], { c: '#4f8cff', w: 3 }); g.text('a = ' + N(a), [a / 2, 0.8], { dy: -14, c: '#4f8cff', bold: 1 }); }
          if (b) { g.arrow([a, 1.9], [a + b, 1.9], { c: '#e8590c', w: 3 }); g.text('b = ' + N(b), [a + b / 2, 1.9], { dy: -14, c: '#e8590c', bold: 1 }); }
          g.line([a, 0], [a, 1.9], { dash: 1, w: 1, c: '#99a' }); g.dot([a + b, 0], { r: 7, c: '#d6336c' }); g.text(N(a + b), [a + b, 0], { dy: -20, c: '#d6336c', bold: 1, size: 17 }); };
        up();
      } else if (m === 1) {
        let p = -7, q = 3;
        const up = () => { const v = p / q, L = Math.max(4, Math.ceil(Math.abs(v)) + 1), d = gcd(p, q) || 1;
          B.setView([-L - 0.6, L + 0.6], [-1.6, 2.6]);
          C.info(`<div class="fx">${frac(N(p), q)} = ${d > 1 ? frac(N(p / d), q / d) + ' = ' : ''}${N(v)}${Math.abs(v * 1000 - Math.round(v * 1000)) > 1e-9 ? '...' : ''}</div>
          <p>Chia mỗi đoạn đơn vị thành <b>${q}</b> phần bằng nhau, đếm ${Math.abs(p)} phần về phía ${p < 0 ? 'trái' : 'phải'} điểm 0.</p>
          <div class="fx">Số đối: ${frac(N(-p), q)} · Giá trị tuyệt đối: |${frac(N(p), q)}| = ${frac(Math.abs(p), q)}</div>`); };
        C.slider('Tử số', -20, 20, 1, p, (v) => { p = v; up(); }); C.slider('Mẫu số', 1, 8, 1, q, (v) => { q = v; up(); });
        B.draw = (g) => { const L = Math.floor(g.view.x1); axis(g, L, q, 1); const v = p / q;
          if (p) { g.arrow([0, 0.7], [v, 0.7], { c: '#4f8cff', w: 3 }); g.dot([-v, 0], { r: 6, c: '#aab' }); }
          g.dot([v, 0], { r: 7, c: '#d6336c' }); g.text(`${N(p)}/${q}`, [v, 0], { dy: -20, c: '#d6336c', bold: 1, size: 16 }); };
        up();
      } else {
        let a = 2, s = 0; const sg = ['>', '≥', '<', '≤'];
        const up = () => { C.info(`<div class="fx">Tập nghiệm: { x | x ${sg[s]} ${N(a)} }</div><p>Điểm ${N(a)} được vẽ <b>${s % 2 ? 'đậm (thuộc tập nghiệm)' : 'rỗng (không thuộc tập nghiệm)'}</b>.</p><p>Ví dụ: 2x − ${N(2 * a)} ${sg[s]} 0 ⇔ 2x ${sg[s]} ${N(2 * a)} ⇔ x ${sg[s]} ${N(a)}. Nhớ: nhân hoặc chia hai vế với số <b>âm</b> thì phải <b>đổi chiều</b> bất đẳng thức.</p>`); B.redraw(); };
        C.select('Dấu', sg.map((x) => 'x ' + x + ' a'), 0, (i) => { s = i; up(); });
        C.slider('Số a', -8, 8, 0.5, a, (v) => { a = v; up(); });
        B.setView([-10.6, 10.6], [-1.6, 2.4]);
        B.draw = (g) => { axis(g, 10, 1, 1); const to = s < 2 ? 10.3 : -10.3;
          g.line([a, 0.5], [to, 0.5], { c: '#2b8a3e', w: 6 }); g.arrow([a, 0.5], [to, 0.5], { c: '#2b8a3e', w: 2 });
          g.dot([a, 0.5], { r: 8, c: '#2b8a3e', ring: s % 2 === 0 }); };
        up();
      }
    });
  } },

  'chia-het': { name: 'Ước và bội: xếp chấm thành hình chữ nhật', init(C) {
    let n = 12, m = 18, rows = 3;
    const B = C.board({ x: [0, 13], y: [0, 9], grid: 0 });
    const box = C.html('<div class="chips small"></div>');
    const up = () => {
      const dn = divs(n); if (!dn.includes(rows)) rows = dn[Math.floor((dn.length - 1) / 2)];
      box.innerHTML = ''; dn.forEach((d) => { const b = document.createElement('button'); b.className = 'chip' + (d === rows ? ' on' : ''); b.textContent = `${d} × ${n / d}`; b.onclick = () => { rows = d; up(); }; box.appendChild(b); });
      const cols = n / rows; B.setView([0, Math.max(cols, rows) + 1], [0, Math.max(cols, rows) * 0.7 + 1]);
      const dm = divs(m), uc = dn.filter((d) => m % d === 0), kind = n === 1 ? 'không phải số nguyên tố, cũng không phải hợp số' : dn.length === 2 ? '<b>số nguyên tố</b> (chỉ xếp được 1 hàng)' : '<b>hợp số</b>';
      C.info(`<div class="fx">Ư(${n}) = {${dn.join('; ')}}</div><p>${n} là ${kind}.</p>${n > 1 ? `<div class="fx">${n} = ${factor(n)}</div>` : ''}
        <div class="fx">Ư(${m}) = {${dm.join('; ')}}</div><div class="fx">ƯC(${n}, ${m}) = {${uc.join('; ')}}</div>
        <div class="fx">ƯCLN(${n}, ${m}) = <b>${gcd(n, m)}</b> · BCNN(${n}, ${m}) = <b>${lcm(n, m)}</b></div>`);
      B.redraw();
    };
    C.slider('Số n (số chấm)', 1, 60, 1, n, (v) => { n = v; up(); });
    C.slider('Số m (để tìm ƯC, BC)', 1, 60, 1, m, (v) => { m = v; up(); });
    B.draw = (g) => { const cols = n / rows, H = g.view.y1;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) g.dot([c + 1, H - r - 1], { r: Math.max(4, Math.min(13, g.sc() * 0.32)), c: COLS[r % COLS.length] });
      g.text(`${rows} hàng × ${cols} cột = ${n}`, [(cols + 1) / 2, H - rows - 0.9], { bold: 1, size: 15 }); };
    up();
  } },

  'hinh-phang': { name: 'Chu vi và diện tích hình phẳng', init(C, P) {
    const SH = ['Hình chữ nhật', 'Hình vuông', 'Hình bình hành', 'Hình thoi', 'Hình thang cân', 'Tam giác đều', 'Lục giác đều'];
    C.modes(SH, (m) => {
      const B = C.board({ x: [-1, 10], y: [-1, 7], grid: 1 });
      const v = { a: 5, b: 3, h: 3, s: 2, d1: 6, d2: 4, cut: false };
      const sl = (k, label, lo, hi) => C.slider(label, lo, hi, 0.5, v[k], (x) => { v[k] = x; up(); });
      if (m === 0) { sl('a', 'Chiều dài a', 1, 9); sl('b', 'Chiều rộng b', 1, 6); }
      if (m === 1) sl('a', 'Cạnh a', 1, 7);
      if (m === 2) { sl('a', 'Đáy a', 2, 7); sl('h', 'Chiều cao h', 1, 5); sl('s', 'Độ nghiêng', 0, 3); C.check('Cắt ghép thành hình chữ nhật', false, (x) => { v.cut = x; up(); }); }
      if (m === 3) { sl('d1', 'Đường chéo d₁', 1, 9); sl('d2', 'Đường chéo d₂', 1, 6); }
      if (m === 4) { v.a = 7; v.b = 3; sl('a', 'Đáy lớn a', 2, 9); sl('b', 'Đáy nhỏ b', 0.5, 6); sl('h', 'Chiều cao h', 1, 5); }
      if (m === 5 || m === 6) { v.a = 3; sl('a', 'Cạnh a', 1, m === 5 ? 7 : 3.5); }
      const shape = () => { const { a, b, h, s, d1, d2 } = v;
        switch (m) { case 0: return [[0, 0], [a, 0], [a, b], [0, b]]; case 1: return [[0, 0], [a, 0], [a, a], [0, a]];
          case 2: return [[0, 0], [a, 0], [a + s, h], [s, h]]; case 3: return [[0, d2 / 2], [d1 / 2, 0], [d1, d2 / 2], [d1 / 2, d2]];
          case 4: { const B2 = Math.min(a, b); return [[0, 0], [a, 0], [(a + B2) / 2, h], [(a - B2) / 2, h]]; }
          case 5: return [[0, 0], [a, 0], [a / 2, (a * Math.sqrt(3)) / 2]];
          default: return [...Array(6).keys()].map((k) => [a + a * Math.cos((k * Math.PI) / 3), a * Math.sin(Math.PI / 3) + a * Math.sin((k * Math.PI) / 3)]); } };
      const up = () => {
        const pts = shape(), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = Math.max(...xs) + (v.cut ? v.s : 0), my = Math.max(...ys);
        B.setView([-1, Math.max(mx, my * 1.3) + 1.5], [-1.2, Math.max(my, mx / 1.3) + 1]);
        const { a, b, h, s, d1, d2 } = v; let t = '';
        if (m === 0) t = `<div class="fx">C = 2(a + b) = 2(${N(a)} + ${N(b)}) = <b>${N(2 * (a + b))}</b></div><div class="fx">S = a·b = ${N(a)}·${N(b)} = <b>${N(a * b)}</b></div><p>Đếm số ô vuông 1×1 trong hình để kiểm tra diện tích.</p>`;
        if (m === 1) t = `<div class="fx">C = 4a = <b>${N(4 * a)}</b></div><div class="fx">S = a² = ${N(a)}² = <b>${N(a * a)}</b></div>`;
        if (m === 2) t = `<div class="fx">S = a·h = ${N(a)}·${N(h)} = <b>${N(a * h)}</b></div><div class="fx">C = 2(a + cạnh bên) ≈ ${N(2 * (a + Math.hypot(s, h)))}</div><p>Bật "Cắt ghép": cắt tam giác bên trái đặt sang phải, ta được hình chữ nhật có cùng đáy a và chiều cao h, nên diện tích bằng a·h.</p>`;
        if (m === 3) t = `<div class="fx">S = ${frac('d₁·d₂', '2')} = ${frac(N(d1) + '·' + N(d2), '2')} = <b>${N((d1 * d2) / 2)}</b></div><div class="fx">Cạnh ≈ ${N(Math.hypot(d1 / 2, d2 / 2))} · C ≈ ${N(4 * Math.hypot(d1 / 2, d2 / 2))}</div><p>Hình thoi chiếm đúng một nửa hình chữ nhật (nét đứt) có hai cạnh là d₁ và d₂.</p>`;
        if (m === 4) { const B2 = Math.min(a, b), sd = Math.hypot((a - B2) / 2, h); t = `<div class="fx">S = ${frac('(a + b)·h', '2')} = ${frac(`(${N(a)} + ${N(B2)})·${N(h)}`, '2')} = <b>${N(((a + B2) * h) / 2)}</b></div><div class="fx">Cạnh bên ≈ ${N(sd)} · C ≈ ${N(a + B2 + 2 * sd)}</div><p>Hình thang cân có hai cạnh bên bằng nhau, hai đường chéo bằng nhau.</p>`; }
        if (m === 5) t = `<div class="fx">C = 3a = <b>${N(3 * a)}</b></div><p>Tam giác đều có 3 cạnh bằng nhau và 3 góc bằng nhau (mỗi góc 60°).</p>`;
        if (m === 6) t = `<div class="fx">C = 6a = <b>${N(6 * a)}</b></div><p>Lục giác đều ghép từ <b>6 tam giác đều</b> cạnh a. Sáu cạnh bằng nhau, sáu góc bằng nhau (mỗi góc 120°), ba đường chéo chính bằng nhau.</p>`;
        C.info(t); B.redraw();
      };
      B.draw = (g) => { const pts = shape();
        if (m === 3) g.poly([[0, 0], [v.d1, 0], [v.d1, v.d2], [0, v.d2]], { dash: 1, c: '#99a', w: 1 });
        g.poly(pts, { fill: 'rgba(79,140,255,.28)', c: '#1d4ed8', w: 2.5 });
        if (m === 3) { g.line(pts[0], pts[2], { dash: 1, c: '#d6336c' }); g.line(pts[1], pts[3], { dash: 1, c: '#d6336c' }); g.text('d₁', [v.d1 * 0.75, v.d2 / 2], { dy: -10, c: '#d6336c', bold: 1 }); g.text('d₂', [v.d1 / 2, v.d2 * 0.75], { dx: 12, c: '#d6336c', bold: 1 }); }
        if (m === 2 || m === 4) { const x = m === 2 ? v.s : pts[3][0]; g.line([x, 0], [x, v.h], { dash: 1, c: '#d6336c' }); g.text('h', [x, v.h / 2], { dx: 10, c: '#d6336c', bold: 1 }); }
        if (m === 2 && v.cut) { g.poly([[0, 0], [v.s, 0], [v.s, v.h]], { fill: 'rgba(242,95,92,.45)', c: 'none' }); g.poly([[v.a, 0], [v.a + v.s, 0], [v.a + v.s, v.h]], { fill: 'rgba(242,95,92,.45)', c: '#f25f5c', dash: 1 }); g.arrow([v.s * 0.4, v.h * 0.25], [v.a + v.s * 0.6, v.h * 0.25], { c: '#f25f5c', w: 1.5 }); }
        if (m === 6) { const c = [v.a, v.a * Math.sin(Math.PI / 3)]; pts.forEach((p) => g.line(c, p, { dash: 1, c: '#2b8a3e', w: 1.5 })); }
        if (m === 5) g.line([v.a / 2, 0], pts[2], { dash: 1, c: '#d6336c', w: 1 });
        if (m <= 1) { g.text('a = ' + N(v.a), [v.a / 2, 0], { dy: 16, bold: 1 }); g.text((m ? 'a' : 'b') + ' = ' + N(m ? v.a : v.b), [0, (m ? v.a : v.b) / 2], { dx: -30, bold: 1 }); }
      };
      up();
    }, P && P.mode);
  } },

  'doi-xung': { name: 'Hình có trục đối xứng, tâm đối xứng', init(C) {
    C.modes(['Trục đối xứng', 'Tâm đối xứng'], (m) => {
      const B = C.board({ x: [-6, 6], y: [-4.5, 4.5], grid: 1 });
      const P = [[1, 3], [3.5, 2], [2.5, -1], [0.5, -3]].map((q, i) => B.pt(q[0], q[1], { name: 'ABCD'[i], snap: 0.5 }));
      const img = (p) => (m === 0 ? [-p.x, p.y] : [-p.x, -p.y]);
      B.draw = (g) => {
        if (m === 0) g.line([0, -5], [0, 5], { c: '#d6336c', w: 2.5, dash: 1 }); else g.dot([0, 0], { r: 6, c: '#d6336c' });
        g.poly(P.map((p) => [p.x, p.y]), { fill: 'rgba(79,140,255,.3)', c: '#1d4ed8' });
        g.poly(P.map(img), { fill: 'rgba(255,140,66,.3)', c: '#e8590c' });
        P.forEach((p, i) => { const q = img(p); g.line([p.x, p.y], q, { dash: 1, c: '#bbb', w: 1 }); g.dot(q, { c: '#e8590c' }); g.text('ABCD'[i] + "'", q, { dx: -12, dy: -12, c: '#e8590c', bold: 1 }); });
        if (m === 1) g.text('O', [0, 0], { dx: 12, dy: 12, c: '#d6336c', bold: 1 });
      };
      C.info(m === 0 ? `<p>Kéo các điểm A, B, C, D. Hình màu cam là ảnh <b>gấp đôi qua trục</b> (nét đứt đỏ). Hai nửa trùng khít nhau khi gấp theo trục.</p><p>Số trục đối xứng: hình vuông 4, hình chữ nhật 2, tam giác đều 3, lục giác đều 6, hình thang cân 1, hình tròn: vô số.</p>`
        : `<p>Hình màu cam là ảnh khi <b>quay nửa vòng (180°) quanh tâm O</b>. Mỗi điểm và ảnh của nó nằm hai phía của O, cách đều O.</p><p>Có tâm đối xứng: hình vuông, chữ nhật, thoi, bình hành, lục giác đều, hình tròn. Không có: tam giác đều, hình thang cân.</p>`);
      B.redraw();
    });
  } },

  'phan-so': { name: 'Phân số và số thập phân', init(C, P0) {
    C.modes(['Hình tròn', 'So sánh, cộng', 'Lưới 100 ô'], (m) => {
      const B = C.board({ x: [-1, 13], y: [-1, 7], grid: 0 });
      if (m === 0) {
        let a = 3, b = 4;
        const up = () => { const k = Math.max(1, Math.ceil(a / b)), d = gcd(a, b) || 1;
          B.setView([-0.2, Math.max(2.4 * k, 4.8)], [-1.6, 2.6]);
          C.info(`<div class="fx">${frac(a, b)}${d > 1 ? ' = ' + frac(a / d, b / d) : ''} = ${N(a / b)}</div>${a > b ? `<div class="fx">Hỗn số: ${Math.floor(a / b)} ${a % b ? frac(a % b, b) : ''}</div>` : ''}<p>Mẫu số ${b}: chia mỗi hình tròn thành ${b} phần bằng nhau. Tử số ${a}: tô màu ${a} phần.</p>`); B.redraw(); };
        C.slider('Tử số a', 0, 15, 1, a, (v) => { a = v; up(); }); C.slider('Mẫu số b', 1, 12, 1, b, (v) => { b = v; up(); });
        B.draw = (g) => { const k = Math.max(1, Math.ceil(a / b));
          for (let c = 0; c < k; c++) { const O = [1.1 + 2.4 * c, 0.5];
            for (let i = 0; i < b; i++) { const filled = c * b + i < a; g.sector(O, 1, Math.PI / 2 - ((i + 1) * 2 * Math.PI) / b, Math.PI / 2 - (i * 2 * Math.PI) / b, { fill: filled ? COLS[1] : '#fff', c: '#1d2b4f', w: 1.5 }); } } };
        up();
      } else if (m === 1) {
        let a = 2, b = 3, c = 3, d = 4;
        const up = () => { const L = a * d, R = c * b, s = a * d + c * b, M = b * d, gg = gcd(s, M);
          C.info(`<div class="fx">${frac(a, b)} = ${frac(a * d, M)} ; ${frac(c, d)} = ${frac(c * b, M)}</div><div class="fx">${frac(a, b)} ${L > R ? '>' : L < R ? '<' : '='} ${frac(c, d)}</div>
          <div class="fx">${frac(a, b)} + ${frac(c, d)} = ${frac(s, M)}${gg > 1 ? ' = ' + frac(s / gg, M / gg) : ''}</div><p>Quy đồng mẫu số rồi so sánh (hoặc cộng) các tử số.</p>`); B.redraw(); };
        C.slider('Tử a', 0, 12, 1, a, (v) => { a = v; up(); }); C.slider('Mẫu b', 1, 12, 1, b, (v) => { b = v; up(); });
        C.slider('Tử c', 0, 12, 1, c, (v) => { c = v; up(); }); C.slider('Mẫu d', 1, 12, 1, d, (v) => { d = v; up(); });
        B.setView([-0.5, 12.5], [-0.5, 6]);
        B.draw = (g) => { const bar = (y, p, q, col) => { const w = 12; for (let i = 0; i < Math.max(q, p); i++) { const x0 = ((i % q) * w) / q, row = Math.floor(i / q); g.poly([[x0, y - row * 1.4], [x0 + w / q, y - row * 1.4], [x0 + w / q, y + 1 - row * 1.4], [x0, y + 1 - row * 1.4]], { fill: i < p ? col : '#fff', w: 1.5 }); } };
          bar(4.2, a, b, COLS[0]); g.text(`${a}/${b}`, [0, 4.7], { dx: -18, bold: 1 }); bar(1.2, c, d, COLS[1]); g.text(`${c}/${d}`, [0, 1.7], { dx: -18, bold: 1 }); };
        up();
      } else {
        let k = 35; B.setView([-0.5, 10.5], [-0.5, 10.5]);
        const up = () => { C.info(`<div class="fx">${frac(k, 100)} = <b>${N(k / 100)}</b> = <b>${k}%</b></div><p>Mỗi ô là ${frac(1, 100)} = 0,01 = 1%. Một cột 10 ô là ${frac(1, 10)} = 0,1 = 10%.</p>`); B.redraw(); };
        C.slider('Số ô tô màu', 0, 100, 1, k, (v) => { k = v; up(); });
        B.draw = (g) => { for (let i = 0; i < 100; i++) { const x = Math.floor(i / 10), y = 9 - (i % 10); g.poly([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], { fill: i < k ? COLS[2] : '#fff', w: 1, c: '#99a' }); } };
        up();
      }
    }, P0 && P0.mode);
  } },

  goc: { name: 'Góc và số đo góc', init(C, P0) {
    C.modes(['Đo góc', 'Hai đường thẳng cắt nhau'], (m) => {
      const B = C.board({ x: [-6, 6], y: [-4, 5], grid: 0 });
      if (m === 0) {
        const O = [0, -1.5], A = B.pt(4.5, -1.5, { name: 'x', c: '#4f8cff' }), Cp = B.pt(1.5, 2.5, { name: 'y', c: '#e8590c' }); let bis = false;
        C.check('Vẽ tia phân giác', false, (v) => { bis = v; B.redraw(); });
        B.draw = (g) => {
          g.arc(O, 3, 0, Math.PI, { c: '#dde', w: 8 }); for (let d = 0; d <= 180; d += 10) { const a = (d * Math.PI) / 180; g.line([O[0] + 2.85 * Math.cos(a), O[1] + 2.85 * Math.sin(a)], [O[0] + 3.15 * Math.cos(a), O[1] + 3.15 * Math.sin(a)], { w: 1, c: '#99a' }); }
          g.line(O, [A.x, A.y], { w: 3, c: '#4f8cff' }); g.line(O, [Cp.x, Cp.y], { w: 3, c: '#e8590c' });
          const deg = g.angle([A.x, A.y], O, [Cp.x, Cp.y], { r: 45, fill: 'rgba(214,51,108,.12)' });
          if (bis) { const a0 = Math.atan2(A.y - O[1], A.x - O[0]), a1 = Math.atan2(Cp.y - O[1], Cp.x - O[0]); let d = a1 - a0; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI; const mm = a0 + d / 2; g.line(O, [O[0] + 5 * Math.cos(mm), O[1] + 5 * Math.sin(mm)], { dash: 1, c: '#2b8a3e', w: 2.5 }); g.text('t', [O[0] + 5.2 * Math.cos(mm), O[1] + 5.2 * Math.sin(mm)], { c: '#2b8a3e', bold: 1 }); }
          g.dot(O, { r: 5 }); g.text('O', O, { dy: 16, bold: 1 });
          const t = deg < 0.5 ? 'góc không' : deg < 89.5 ? 'góc nhọn' : deg < 90.5 ? 'góc vuông' : deg < 179.5 ? 'góc tù' : 'góc bẹt';
          C.info(`<div class="fx">∠xOy = <b>${Math.round(deg)}°</b> → ${t}</div><p>Góc nhọn: nhỏ hơn 90°. Góc vuông: bằng 90°. Góc tù: lớn hơn 90° và nhỏ hơn 180°. Góc bẹt: 180°.</p>${bis ? `<p>Tia phân giác Ot chia góc thành hai góc bằng nhau, mỗi góc ${N(deg / 2)}°.</p>` : ''}`);
        };
      } else {
        const P = B.pt(3, 2.5, { name: 'P' });
        B.draw = (g) => { const O = [0, 0], a = Math.atan2(P.y, P.x), u = [Math.cos(a) * 5, Math.sin(a) * 5];
          g.line([-5.5, 0], [5.5, 0], { w: 3, c: '#4f8cff' }); g.line([-u[0], -u[1]], u, { w: 3, c: '#e8590c' });
          const d1 = g.angle([5, 0], O, u, { r: 40, c: '#d6336c', fill: 'rgba(214,51,108,.15)' }); g.angle(u, O, [-5, 0], { r: 32, c: '#2b8a3e' });
          g.angle([-5, 0], O, [-u[0], -u[1]], { r: 40, c: '#d6336c', fill: 'rgba(214,51,108,.15)' }); g.angle([-u[0], -u[1]], O, [5, 0], { r: 32, c: '#2b8a3e' });
          g.dot(O, { r: 5 }); g.text('O', O, { dx: 10, dy: 14, bold: 1 });
          C.info(`<p>Hai đường thẳng cắt nhau tạo thành 4 góc.</p><div class="fx">Hai góc <b style="color:#d6336c">đối đỉnh</b> bằng nhau: ${Math.round(d1)}° = ${Math.round(d1)}°</div><div class="fx">Hai góc <b style="color:#2b8a3e">kề bù</b> có tổng 180°: ${Math.round(d1)}° + ${180 - Math.round(d1)}° = 180°</div>`); };
      }
      B.redraw();
    }, P0 && P0.mode);
  } },

  'xac-suat': { name: 'Thí nghiệm xác suất', init(C, P0) {
    C.modes(['Tung đồng xu', 'Gieo xúc xắc', 'Gieo 2 xúc xắc (tổng)', 'Lấy bóng trong hộp'], (m) => {
      const B = C.board({ x: [0, 7], y: [-0.08, 1.05], grid: 0, stretch: true });
      let red = 3, blue = 5, cnt, last = '', total = 0;
      const outs = () => m === 0 ? ['Sấp', 'Ngửa'] : m === 1 ? ['1', '2', '3', '4', '5', '6'] : m === 2 ? [...Array(11).keys()].map((i) => String(i + 2)) : ['Đỏ', 'Xanh'];
      const theo = (i) => m === 0 ? 1 / 2 : m === 1 ? 1 / 6 : m === 2 ? (6 - Math.abs(i + 2 - 7)) / 36 : i === 0 ? red / (red + blue) : blue / (red + blue);
      const reset = () => { cnt = outs().map(() => 0); total = 0; last = ''; };
      const roll = () => { const d = () => 1 + Math.floor(Math.random() * 6);
        if (m === 0) { const i = Math.random() < 0.5 ? 0 : 1; cnt[i]++; last = outs()[i]; }
        else if (m === 1) { const i = d(); cnt[i - 1]++; last = '⚀⚁⚂⚃⚄⚅'[i - 1]; }
        else if (m === 2) { const x = d(), y = d(); cnt[x + y - 2]++; last = `${'⚀⚁⚂⚃⚄⚅'[x - 1]} ${'⚀⚁⚂⚃⚄⚅'[y - 1]} = ${x + y}`; }
        else { const i = Math.random() < red / (red + blue) ? 0 : 1; cnt[i]++; last = i ? '🔵' : '🔴'; } total++; };
      const up = () => { const o = outs(); const mx = Math.max(0.25, ...cnt.map((c) => (total ? c / total : 0)), ...o.map((_, i) => theo(i))) * 1.2;
        B.setView([0, o.length + 0.6], [-mx * 0.08, mx]);
        const ev = m === 1 ? `<p>Ví dụ biến cố "mặt chẵn chấm": thực nghiệm ${total ? N((cnt[1] + cnt[3] + cnt[5]) / total) : '—'}, lý thuyết ${frac(3, 6)} = 0,5.</p>` : m === 2 ? `<p>Không gian mẫu có 36 kết quả đồng khả năng. Tổng 7 có nhiều cách nhất (6 cách) nên xác suất lớn nhất: ${frac(6, 36)} = ${frac(1, 6)}.</p>` : '';
        C.info(`<div class="big">${last || '🎲'}</div><p>Số lần thử: <b>${total}</b></p><table class="tb"><tr><th>Kết quả</th><th>Số lần</th><th>XS thực nghiệm</th><th>XS lý thuyết</th></tr>${o.map((x, i) => `<tr><td>${x}</td><td>${cnt[i]}</td><td>${total ? N(cnt[i] / total, 3) : '—'}</td><td>${N(theo(i), 3)}</td></tr>`).join('')}</table>
          <p>Xác suất thực nghiệm = ${frac('số lần xảy ra', 'tổng số lần thử')}. Thử càng nhiều lần, cột màu càng gần vạch đứt (xác suất lý thuyết).</p>${ev}`); B.redraw(); };
      if (m === 3) { C.slider('Số bóng đỏ', 1, 10, 1, red, (v) => { red = v; reset(); up(); }); C.slider('Số bóng xanh', 1, 10, 1, blue, (v) => { blue = v; reset(); up(); }); }
      const row = C.html('<div class="chips"></div>');
      [[1, 'Thử 1 lần'], [10, '+10'], [100, '+100'], [1000, '+1000']].forEach(([k, t]) => { const b = document.createElement('button'); b.className = 'chip on'; b.textContent = t; b.onclick = () => { for (let i = 0; i < k; i++) roll(); up(); }; row.appendChild(b); });
      const rb = document.createElement('button'); rb.className = 'chip'; rb.textContent = 'Làm lại'; rb.onclick = () => { reset(); up(); }; row.appendChild(rb);
      B.draw = (g) => { const o = outs();
        g.line([0.3, 0], [o.length + 0.5, 0], { w: 1.5 });
        o.forEach((x, i) => { const cx = i + 1, f = total ? cnt[i] / total : 0, t = theo(i);
          g.poly([[cx - 0.32, 0], [cx + 0.32, 0], [cx + 0.32, f], [cx - 0.32, f]], { fill: m === 3 ? (i ? '#4f8cff' : '#f25f5c') : COLS[i % COLS.length], c: 'none' });
          g.line([cx - 0.42, t], [cx + 0.42, t], { dash: 1, c: '#111', w: 2 }); g.text(x, [cx, 0], { dy: 14, size: 12 });
          if (total) g.text(N(f, 2), [cx, f], { dy: -10, size: 11, c: '#445' }); }); };
      reset(); up();
    }, P0 && P0.mode);
  } },

  'can-bac-hai': { name: 'Căn bậc hai', init(C, P0) {
    C.modes(['Diện tích và cạnh hình vuông', '√2 trên trục số'], (m) => {
      const B = C.board({ x: [-1, 10], y: [-1.5, 8], grid: 1 });
      if (m === 0) {
        let S = 20;
        const up = () => { const a = Math.sqrt(S), ok = Math.abs(a - Math.round(a)) < 1e-9;
          C.info(`<div class="fx">Hình vuông diện tích S = ${N(S)} có cạnh a = √${N(S)} ${ok ? '= <b>' + N(a) + '</b>' : '≈ <b>' + N(a, 3) + '</b>'}</div><p>${ok ? `${N(S)} là số chính phương: ${N(a)}² = ${N(S)}.` : `√${N(S)} là <b>số vô tỉ</b> (số thập phân vô hạn không tuần hoàn), nằm giữa ${Math.floor(a)} và ${Math.floor(a) + 1} vì ${Math.floor(a)}² = ${Math.floor(a) ** 2} < ${N(S)} < ${(Math.floor(a) + 1) ** 2}.`}</p><p>Căn bậc hai số học của a ≥ 0 là số x ≥ 0 sao cho x² = a.</p>`); B.redraw(); };
        C.slider('Diện tích S', 0, 64, 1, S, (v) => { S = v; up(); });
        B.draw = (g) => { const a = Math.sqrt(S); g.poly([[0, 0], [a, 0], [a, a], [0, a]], { fill: 'rgba(70,201,138,.35)', c: '#2b8a3e', w: 2.5 }); g.text('S = ' + N(S), [a / 2, a / 2], { bold: 1, size: 15 }); g.text('a ≈ ' + N(a, 2), [a / 2, 0], { dy: 16, bold: 1, c: '#2b8a3e' }); };
        up();
      } else {
        B.setView([-3.5, 3.5], [-1.6, 2.6]);
        B.draw = (g) => { g.arrow([-3.3, 0], [3.4, 0], { w: 2 }); for (let k = -3; k <= 3; k++) { g.line([k, -0.1], [k, 0.1]); g.text(N(k), [k, 0], { dy: 18, size: 12 }); }
          g.poly([[0, 0], [1, 0], [1, 1], [0, 1]], { fill: 'rgba(79,140,255,.25)', c: '#1d4ed8' }); g.line([0, 0], [1, 1], { c: '#d6336c', w: 3 });
          g.arc([0, 0], Math.SQRT2, 0, Math.PI / 4, { dash: 1, c: '#d6336c' }); g.dot([Math.SQRT2, 0], { r: 6, c: '#d6336c' }); g.text('√2', [Math.SQRT2, 0], { dy: -16, bold: 1, c: '#d6336c' }); };
        C.info(`<p>Hình vuông cạnh 1 có đường chéo dài √2 (vì diện tích hình vuông dựng trên đường chéo bằng 2).</p><p>Quay đường chéo về trục số bằng compa, ta được điểm biểu diễn <b>√2 ≈ 1,414</b>.</p><p>Mỗi số thực đều được biểu diễn bởi một điểm trên trục số.</p>`); B.redraw();
      }
    }, P0 && P0.mode);
  } },

  'bieu-do': { name: 'Biểu đồ thống kê', init(C, P0) {
    const data = (P0 && P0.data) || [['Bóng đá', 12], ['Cầu lông', 8], ['Bơi', 5], ['Bóng rổ', 4], ['Cờ vua', 3]];
    let type = (P0 && P0.type) || 0, rel = !!(P0 && P0.rel);
    const B = C.board({ x: [-3.2, 6.5], y: [-3.2, 3.2], grid: 0 });
    let mx = 1;
    B.draw = (g) => {
      const sum = data.reduce((s, d) => s + d[1], 0) || 1;
      if (type === 1) {
        let a = Math.PI / 2;
        data.forEach((d, i) => {
          const da = (d[1] / sum) * Math.PI * 2;
          if (da > 0) g.sector([0, 0], 3, a - da, a, { fill: COLS[i], c: '#fff', w: 2 });
          const mm = a - da / 2;
          if (d[1]) g.text(Math.round((d[1] / sum) * 100) + '%', [1.9 * Math.cos(mm), 1.9 * Math.sin(mm)], { bold: 1, c: '#fff', size: 13 });
          a -= da;
          g.poly([[3.6, 2.6 - i * 0.8], [4, 2.6 - i * 0.8], [4, 3 - i * 0.8], [3.6, 3 - i * 0.8]], { fill: COLS[i], c: 'none' });
          g.text(d[0], [4.2, 2.8 - i * 0.8], { align: 'left', size: 13 });
        });
      } else {
        g.line([0.2, 0], [data.length + 0.4, 0], { w: 1.5 }); g.line([0.2, 0], [0.2, mx], { w: 1.5 });
        const step = mx > 60 ? 20 : mx > 25 ? 5 : mx > 10 ? 2 : 1;
        for (let y = step; y < mx; y += step) { g.line([0.2, y], [data.length + 0.4, y], { c: '#eef', w: 1 }); g.text(String(y), [0.2, y], { dx: -14, size: 11, c: '#778' }); }
        const pts = data.map((d, i) => [i + 1, rel ? (d[1] / sum) * 100 : d[1]]);
        if (type === 0) pts.forEach((p, i) => g.poly([[p[0] - 0.3, 0], [p[0] + 0.3, 0], [p[0] + 0.3, p[1]], [p[0] - 0.3, p[1]]], { fill: COLS[i], c: 'none' }));
        else { g.poly(pts, { open: true, c: '#1d4ed8', w: 3 }); pts.forEach((p) => g.dot(p, { r: 5, c: '#1d4ed8' })); }
        pts.forEach((p, i) => { g.text(rel ? N(p[1], 1) + '%' : String(p[1]), p, { dy: -12, bold: 1, size: 12 }); g.text(data[i][0], [p[0], 0], { dy: 14, size: 12 }); });
      }
    };
    const draw = () => {
      const sum = data.reduce((s, d) => s + d[1], 0) || 1;
      B.opt.stretch = type !== 1;
      if (type === 1) B.setView([-3.2, 6.5], [-3.2, 3.2]);
      else { mx = Math.max(1, ...data.map((d) => (rel ? (d[1] / sum) * 100 : d[1]))) * 1.18; B.setView([0, data.length + 0.5], [0, mx]); }
      const rows = data.map((d) => `<tr><td>${esc(d[0])}</td><td>${d[1]}</td><td>${N((d[1] / sum) * 100, 1)}%</td></tr>`).join('');
      C.info(`<table class="tb"><tr><th>Loại</th><th>Tần số</th><th>Tần số tương đối</th></tr>${rows}<tr><td><b>Tổng</b></td><td><b>${sum}</b></td><td><b>100%</b></td></tr></table><p>Tần số tương đối = ${frac('tần số', 'tổng số')} · 100%. Biểu đồ quạt tròn thể hiện mỗi loại chiếm bao nhiêu phần trăm của cả hình tròn.</p>`);
    };
    C.select('Loại biểu đồ', ['Biểu đồ cột', 'Biểu đồ quạt tròn', 'Biểu đồ đoạn thẳng'], type, (i) => { type = i; draw(); });
    C.check('Vẽ theo tần số tương đối (%)', rel, (v) => { rel = v; draw(); });
    const tb = C.html('<div class="dt"></div>');
    tb.innerHTML = '<p class="muted">Sửa số liệu ngay trong bảng:</p>' + data.map((d, i) => `<div class="dr"><input value="${esc(d[0])}" data-i="${i}" data-k="0"><input type="number" min="0" max="999" value="${d[1]}" data-i="${i}" data-k="1"></div>`).join('');
    tb.addEventListener('input', (e) => { const t = e.target, i = +t.dataset.i; if (t.dataset.k === '0') data[i][0] = t.value; else data[i][1] = Math.max(0, Math.min(999, +t.value || 0)); draw(); });
    draw();
  } },
  ...W2,
};

// ---------- Khung gắn mô hình 2D ----------
export function mount2D(host, id, preset = {}) {
  const Wd = WIDGETS[id];
  host.innerHTML = `<div class="w2"><div class="w2-view"></div><div class="w2-side"><h3>${Wd.name}</h3><div class="w2-modes chips"></div><div class="w2-ctrl"></div><div class="w2-info"></div></div></div>`;
  const view = host.querySelector('.w2-view'), ctrl = host.querySelector('.w2-ctrl'), infoEl = host.querySelector('.w2-info'), modes = host.querySelector('.w2-modes');
  let B = null;
  const C = {
    board(opt) { if (B) { B.dispose(); view.innerHTML = ''; } B = makeBoard(view, opt); return B; },
    slider(label, min, max, step, val, cb) {
      const w = document.createElement('label'); w.className = 'sl';
      w.innerHTML = `<span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><output>${fm(val)}</output>`;
      const i = w.querySelector('input'), o = w.querySelector('output');
      i.addEventListener('input', () => { o.textContent = fm(+i.value); cb(+i.value); }); ctrl.appendChild(w); return i;
    },
    select(label, opts, val, cb) {
      const w = document.createElement('label'); w.className = 'sel'; w.innerHTML = `<span>${label}</span><select>${opts.map((o, i) => `<option value="${i}"${i === val ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
      w.querySelector('select').addEventListener('change', (e) => cb(+e.target.value)); ctrl.appendChild(w);
    },
    check(label, val, cb) { const w = document.createElement('label'); w.className = 'ck'; w.innerHTML = `<input type="checkbox"${val ? ' checked' : ''}> ${label}`; w.querySelector('input').addEventListener('change', (e) => cb(e.target.checked)); ctrl.appendChild(w); },
    btn(label, cb) { const b = document.createElement('button'); b.className = 'chip'; b.textContent = label; b.onclick = cb; ctrl.appendChild(b); return b; },
    html(h) { const d = document.createElement('div'); d.innerHTML = h; const e = d.firstElementChild; ctrl.appendChild(e); return e; },
    info(h) { infoEl.innerHTML = h; },
    modes(list, cb, init = 0) {
      const go = (i) => { [...modes.children].forEach((b, j) => b.classList.toggle('on', i === j)); ctrl.innerHTML = ''; infoEl.innerHTML = ''; cb(i); };
      list.forEach((t, i) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = t; b.onclick = () => go(i); modes.appendChild(b); });
      go(init || 0);
    },
  };
  Wd.init(C, preset);
  return { dispose() { if (B) B.dispose(); host.innerHTML = ''; } };
}