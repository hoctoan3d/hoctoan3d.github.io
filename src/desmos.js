// Công cụ vẽ đồ thị tự do kiểu Desmos mini (không dùng eval)
import { makeBoard } from './board.js';
import { fm, esc } from './util.js';

const COLORS = ['#4f8cff', '#e8590c', '#2bb673', '#9b6cff'];
const FNS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: Math.log10 };

// Bộ phân tích biểu thức toán an toàn: hỗ trợ +, -, *, /, ^, ngoặc, nhân ẩn (2x, ax, 2(x+1))
export function compileMathExpr(raw) {
  const s = String(raw || '').trim().toLowerCase().replace(/−/g, '-').replace(/,/g, '.').replace(/π/g, 'pi');
  if (!s) return null;
  const toks = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let num = '';
      while (i < s.length && /[0-9.]/.test(s[i])) num += s[i++];
      if (isNaN(+num)) throw new Error('Số không hợp lệ');
      toks.push({ t: 'n', v: +num });
      continue;
    }
    if (/[a-z]/.test(ch)) {
      let id = '';
      while (i < s.length && /[a-z]/.test(s[i])) id += s[i++];
      if (FNS[id]) toks.push({ t: 'fn', v: id });
      else if (id === 'pi') toks.push({ t: 'n', v: Math.PI });
      else if (id === 'e') toks.push({ t: 'n', v: Math.E });
      else {
        // tách chuỗi chữ như "ax" thành 'a', '*', 'x'
        for (let k = 0; k < id.length; k++) {
          if (!'xabc'.includes(id[k])) throw new Error(`Không nhận diện được "${id}"`);
          if (k > 0) toks.push({ t: 'op', v: '*' });
          toks.push({ t: 'id', v: id[k] });
        }
      }
      continue;
    }
    if ('+-*/^()'.includes(ch)) { toks.push({ t: ch === '(' || ch === ')' ? ch : 'op', v: ch }); i++; continue; }
    throw new Error(`Ký tự không hợp lệ "${ch}"`);
  }
  // Chèn dấu * ẩn giữa: n/id/')' và id/fn/'('
  const out = [];
  const endsAtom = (t) => t && (t.t === 'n' || t.t === 'id' || t.t === ')');
  const startsAtom = (t) => t && (t.t === 'n' || t.t === 'id' || t.t === 'fn' || t.t === '(');
  for (const tk of toks) {
    if (endsAtom(out[out.length - 1]) && startsAtom(tk)) out.push({ t: 'op', v: '*' });
    out.push(tk);
  }
  let pos = 0;
  const peek = () => out[pos];
  const eat = () => out[pos++];
  function parseAdd() {
    let fn = parseMul();
    while (peek()?.t === 'op' && (peek().v === '+' || peek().v === '-')) {
      const op = eat().v, r = parseMul(), l = fn;
      fn = op === '+' ? (env) => l(env) + r(env) : (env) => l(env) - r(env);
    }
    return fn;
  }
  function parseMul() {
    let fn = parsePow();
    while (peek()?.t === 'op' && (peek().v === '*' || peek().v === '/')) {
      const op = eat().v, r = parsePow(), l = fn;
      fn = op === '*' ? (env) => l(env) * r(env) : (env) => l(env) / r(env);
    }
    return fn;
  }
  function parsePow() {
    const base = parseUnary();
    if (peek()?.t === 'op' && peek().v === '^') {
      eat();
      const exp = parsePow();
      return (env) => Math.pow(base(env), exp(env));
    }
    return base;
  }
  function parseUnary() {
    if (peek()?.t === 'op' && (peek().v === '+' || peek().v === '-')) {
      const op = eat().v, f = parseUnary();
      return op === '-' ? (env) => -f(env) : f;
    }
    return parseAtom();
  }
  function parseAtom() {
    const tk = eat();
    if (!tk) throw new Error('Thiếu biểu thức');
    if (tk.t === 'n') return () => tk.v;
    if (tk.t === 'id') return (env) => env[tk.v];
    if (tk.t === 'fn') {
      if (eat()?.t !== '(') throw new Error('Thiếu dấu ngoặc');
      const arg = parseAdd();
      if (eat()?.t !== ')') throw new Error('Thiếu dấu ngoặc đóng');
      const mfn = FNS[tk.v];
      return (env) => mfn(arg(env));
    }
    if (tk.t === '(') {
      const inner = parseAdd();
      if (eat()?.t !== ')') throw new Error('Thiếu dấu ngoặc đóng');
      return inner;
    }
    throw new Error('Cú pháp không hợp lệ');
  }
  const compiled = parseAdd();
  if (pos < out.length) throw new Error('Biểu thức thừa ký tự');
  return compiled;
}

const PRESETS = [
  { name: 'Bậc nhất & Giao điểm (Lớp 8–9)', exprs: ['2x - 1', '-x + 2', 'a*x + b', ''] },
  { name: 'Parabol & Đường thẳng (Lớp 9)', exprs: ['0.5*x^2', 'x + 1.5', '', ''] },
  { name: 'Tỉ lệ nghịch (Lớp 7)', exprs: ['4/x', '-4/x', 'x', ''] },
  { name: 'Căn thức & Trị tuyệt đối', exprs: ['sqrt(x)', 'abs(x - 1)', '', ''] },
];

export function mountDesmos(host) {
  const state = {
    exprs: ['0.5*x^2', 'a*x + b', '', ''],
    on: [true, true, true, true],
    params: { a: 1, b: 1, c: 0 },
    span: 7,
  };
  host.innerHTML = `
    <div class="w2 desmos-wrap">
      <div class="w2-view"></div>
      <div class="w2-side">
        <h3>📐 Phòng Vẽ Đồ Thị (Desmos mini)</h3>
        <div class="chips small" id="dPresets">${PRESETS.map((p, i) => `<button class="chip" data-i="${i}">${p.name}</button>`).join('')}</div>
        <div class="d-exprs"></div>
        <div class="d-params"></div>
        <div class="chips small" id="dZoom">
          <button class="chip" id="zIn">🔍+ Phóng to</button>
          <button class="chip" id="zOut">🔍− Thu nhỏ</button>
          <button class="chip" id="zReset">↺ Mặc định</button>
        </div>
        <div class="w2-info" id="dInfo"></div>
      </div>
    </div>`;

  const view = host.querySelector('.w2-view');
  const exprBox = host.querySelector('.d-exprs');
  const paramBox = host.querySelector('.d-params');
  const infoBox = host.querySelector('#dInfo');
  const B = makeBoard(view, { x: [-7, 7], y: [-6, 6], grid: 1, axes: true });
  const probe = B.pt(2, 2, { name: 'P', c: '#d6336c', snap: 0.25 });

  let compiled = [];
  function compileAll() {
    compiled = state.exprs.map((s) => {
      try { return { fn: compileMathExpr(s), err: '' }; }
      catch (e) { return { fn: null, err: e.message }; }
    });
  }

  function renderExprInputs() {
    exprBox.innerHTML = state.exprs.map((v, i) => `
      <div class="d-row" style="--c:${COLORS[i]}">
        <input type="checkbox" data-chk="${i}" ${state.on[i] ? 'checked' : ''} title="Hiện/ẩn đồ thị">
        <span class="d-dot"></span>
        <span class="d-eq">y<sub>${i + 1}</sub> =</span>
        <input class="d-inp" data-idx="${i}" value="${esc(v)}" placeholder="Ví dụ: 2x + 1, x^2 - 2">
      </div>
      <div class="d-err" data-err="${i}"></div>`).join('');

    exprBox.querySelectorAll('.d-inp').forEach((inp) => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        state.exprs[idx] = inp.value;
        compileAll();
        updateErrs();
        B.redraw();
      };
    });
    exprBox.querySelectorAll('[data-chk]').forEach((chk) => {
      chk.onchange = () => {
        state.on[+chk.dataset.chk] = chk.checked;
        B.redraw();
      };
    });
  }

  function updateErrs() {
    compiled.forEach((c, i) => {
      const e = exprBox.querySelector(`[data-err="${i}"]`);
      if (e) e.textContent = c.err ? `⚠ ${c.err}` : '';
    });
  }

  function renderParams() {
    paramBox.innerHTML = ['a', 'b', 'c'].map((k) => `
      <label class="sl"><span>Tham số ${k}</span>
        <input type="range" min="-5" max="5" step="0.25" value="${state.params[k]}" data-pk="${k}">
        <output>${fm(state.params[k])}</output>
      </label>`).join('');
    paramBox.querySelectorAll('input').forEach((inp) => {
      inp.oninput = () => {
        const k = inp.dataset.pk;
        state.params[k] = +inp.value;
        inp.nextElementSibling.textContent = fm(+inp.value);
        B.redraw();
      };
    });
  }

  B.draw = (g) => {
    const envBase = { ...state.params };
    const active = [];
    compiled.forEach((c, i) => {
      if (!state.on[i] || !c.fn) return;
      const f = (x) => c.fn({ ...envBase, x });
      g.fn(f, { c: COLORS[i], w: 3 });
      active.push({ i, f, raw: state.exprs[i] });
    });

    const xs = [-2, -1, 0, 1, 2];
    const pv = active.map((a) => `y<sub>${a.i + 1}</sub>(${fm(probe.x)}) = <b>${fm(a.f(probe.x), 2)}</b>`).join(' · ');
    const tbl = active.length ? `<table class="tb"><tr><th>x</th>${xs.map((x) => `<td>${fm(x)}</td>`).join('')}</tr>${active.map((a) => `<tr><th style="color:${COLORS[a.i]}">y<sub>${a.i + 1}</sub></th>${xs.map((x) => `<td>${fm(a.f(x), 2)}</td>`).join('')}</tr>`).join('')}</table>` : '';
    infoBox.innerHTML = `
      <div class="fx">Điểm P(${fm(probe.x)}; ${fm(probe.y)})${pv ? '<br>' + pv : ''}</div>
      ${tbl}
      <p class="muted">Hỗ trợ: <code>+ - * / ^</code>, <code>sqrt()</code>, <code>abs()</code>, <code>sin()</code>, <code>cos()</code> và tham số <code>a, b, c</code>. Kéo điểm P để thăm dò toạ độ.</p>`;
  };

  host.querySelectorAll('#dPresets .chip').forEach((b) => {
    b.onclick = () => {
      const pr = PRESETS[+b.dataset.i];
      state.exprs = pr.exprs.slice();
      state.on = [true, true, true, true];
      renderExprInputs();
      compileAll();
      updateErrs();
      B.redraw();
    };
  });
  const zoom = (k) => { state.span = Math.max(2, Math.min(30, state.span * k)); B.setView([-state.span, state.span], [-state.span * 0.85, state.span * 0.85]); };
  host.querySelector('#zIn').onclick = () => zoom(0.75);
  host.querySelector('#zOut').onclick = () => zoom(1.35);
  host.querySelector('#zReset').onclick = () => { state.span = 7; B.setView([-7, 7], [-6, 6]); };

  renderExprInputs();
  renderParams();
  compileAll();
  updateErrs();
  B.redraw();

  return { dispose() { B.dispose(); host.innerHTML = ''; } };
}