// Bảng vẽ 2D: toạ độ thế giới, điểm kéo được, các hàm vẽ hình học
export function makeBoard(host, opt) {
  const cv = document.createElement('canvas'); host.appendChild(cv);
  const ctx = cv.getContext('2d');
  const B = { opt: { grid: 1, axes: false, ...opt }, pts: [], draw: null, onDrag: null };
  let W = 1, H = 1, sc = 1, sy = 1, ox = 0, oy = 0;
  const X = (x) => ox + sc * x, Y = (y) => oy - sy * y;
  const inv = (px, py) => [(px - ox) / sc, (oy - py) / sy];
  function layout() {
    const r = host.getBoundingClientRect(); W = Math.max(50, r.width); H = Math.max(50, r.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [x0, x1] = B.opt.x, [y0, y1] = B.opt.y;
    if (B.opt.stretch) { sc = (W - 50) / (x1 - x0); sy = (H - 40) / (y1 - y0); ox = 40 - sc * x0; oy = H - 28 + sy * y0; }
    else { sc = sy = Math.min(W / (x1 - x0), H / (y1 - y0)); ox = W / 2 - (sc * (x0 + x1)) / 2; oy = H / 2 + (sc * (y0 + y1)) / 2; }
  }
  const S = (o, d) => { ctx.strokeStyle = o.c || d || '#1d2b4f'; ctx.lineWidth = o.w || 2; ctx.setLineDash(o.dash ? [6, 5] : []); };
  const g = {
    get view() { const [a, b] = inv(0, H), [c, d] = inv(W, 0); return { x0: a, y0: b, x1: c, y1: d }; },
    sc: () => sc,
    size: () => ({ W, H }), X, Y,
    line(p, q, o = {}) { S(o); ctx.beginPath(); ctx.moveTo(X(p[0]), Y(p[1])); ctx.lineTo(X(q[0]), Y(q[1])); ctx.stroke(); },
    inf(p, q, o = {}) { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, k = 1000 / L; g.line([p[0] - dx * k, p[1] - dy * k], [p[0] + dx * k, p[1] + dy * k], o); },
    poly(pts, o = {}) {
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, X(p[0]), Y(p[1]))); if (!o.open) ctx.closePath();
      if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); } if (o.c !== 'none') { S(o); ctx.stroke(); }
    },
    circle(c, r, o = {}) { ctx.beginPath(); ctx.arc(X(c[0]), Y(c[1]), Math.abs(r) * sc, 0, Math.PI * 2); if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); } if (o.c !== 'none') { S(o); ctx.stroke(); } },
    sector(c, r, a0, a1, o = {}) { ctx.beginPath(); ctx.moveTo(X(c[0]), Y(c[1])); ctx.arc(X(c[0]), Y(c[1]), r * sc, -a0, -a1, true); ctx.closePath(); if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); } if (o.c !== 'none') { S(o); ctx.stroke(); } },
    arc(c, r, a0, a1, o = {}) { S(o); ctx.beginPath(); ctx.arc(X(c[0]), Y(c[1]), r * sc, -a0, -a1, true); ctx.stroke(); },
    dot(p, o = {}) { ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), o.r || 4, 0, Math.PI * 2); ctx.fillStyle = o.c || '#1d2b4f'; ctx.fill(); if (o.ring) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), (o.r || 4) - 2, 0, Math.PI * 2); ctx.fill(); } },
    text(s, p, o = {}) {
      ctx.font = `${o.bold ? '700 ' : ''}${o.size || 14}px system-ui, "Segoe UI", sans-serif`; ctx.fillStyle = o.c || '#1d2b4f';
      ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
      if (o.bg) { const w = ctx.measureText(s).width + 8; ctx.save(); ctx.fillStyle = o.bg; ctx.fillRect(X(p[0]) + (o.dx || 0) - (o.align === 'left' ? 4 : w / 2), Y(p[1]) + (o.dy || 0) - 10, w, 20); ctx.restore(); }
      ctx.fillText(s, X(p[0]) + (o.dx || 0), Y(p[1]) + (o.dy || 0));
    },
    arrow(p, q, o = {}) {
      g.line(p, q, o); const a = Math.atan2(Y(q[1]) - Y(p[1]), X(q[0]) - X(p[0])), x = X(q[0]), y = Y(q[1]), s = 10;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * Math.cos(a - 0.4), y - s * Math.sin(a - 0.4)); ctx.lineTo(x - s * Math.cos(a + 0.4), y - s * Math.sin(a + 0.4)); ctx.closePath(); ctx.fillStyle = o.c || '#1d2b4f'; ctx.fill();
    },
    // Góc AOC (đo theo chiều nhỏ), trả về số đo độ
    angle(A, O, C, o = {}) {
      let a0 = Math.atan2(A[1] - O[1], A[0] - O[0]), a1 = Math.atan2(C[1] - O[1], C[0] - O[0]);
      let d = a1 - a0; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
      const deg = Math.abs(d) * 180 / Math.PI, r = (o.r || 28) / sc;
      if (Math.abs(deg - 90) < 0.5 && o.right !== false) {
        const u = [Math.cos(a0) * r * 0.7, Math.sin(a0) * r * 0.7], v = [Math.cos(a0 + d) * r * 0.7, Math.sin(a0 + d) * r * 0.7];
        g.poly([[O[0] + u[0], O[1] + u[1]], [O[0] + u[0] + v[0], O[1] + u[1] + v[1]], [O[0] + v[0], O[1] + v[1]]], { open: true, c: o.c || '#d6336c', w: 2 });
      } else {
        if (o.fill) { ctx.beginPath(); ctx.moveTo(X(O[0]), Y(O[1])); ctx.arc(X(O[0]), Y(O[1]), r * sc, -a0, -(a0 + d), d > 0); ctx.closePath(); ctx.fillStyle = o.fill; ctx.fill(); }
        S({ c: o.c || '#d6336c', w: 2 }); ctx.beginPath(); ctx.arc(X(O[0]), Y(O[1]), r * sc, -a0, -(a0 + d), d > 0); ctx.stroke();
      }
      if (o.label !== false) { const m = a0 + d / 2, rr = r + 16 / sc; g.text(o.label || Math.round(deg) + '°', [O[0] + Math.cos(m) * rr, O[1] + Math.sin(m) * rr], { c: o.c || '#d6336c', size: 13, bold: 1 }); }
      return deg;
    },
    fn(f, o = {}) {
      const v = g.view; S(o); ctx.beginPath(); let pen = false, py = 0;
      for (let i = 0; i <= 400; i++) {
        const x = v.x0 + ((v.x1 - v.x0) * i) / 400, y = f(x);
        if (!isFinite(y) || Math.abs(y) > 1e4 || (pen && Math.abs(Y(y) - py) > H)) { pen = false; continue; }
        if (pen) ctx.lineTo(X(x), Y(y)); else ctx.moveTo(X(x), Y(y)); pen = true; py = Y(y);
      }
      ctx.stroke();
    },
    grid(step = 1, c = '#e7ecf5') {
      const v = g.view; ctx.lineWidth = 1; ctx.strokeStyle = c; ctx.setLineDash([]); ctx.beginPath();
      for (let x = Math.ceil(v.x0 / step) * step; x <= v.x1; x += step) { ctx.moveTo(X(x), 0); ctx.lineTo(X(x), H); }
      for (let y = Math.ceil(v.y0 / step) * step; y <= v.y1; y += step) { ctx.moveTo(0, Y(y)); ctx.lineTo(W, Y(y)); }
      ctx.stroke();
    },
    axes(step = 1) {
      const v = g.view; g.arrow([v.x0, 0], [v.x1 - 0.05, 0], { c: '#556', w: 1.5 }); g.arrow([0, v.y0], [0, v.y1 - 0.05], { c: '#556', w: 1.5 });
      g.text('x', [v.x1, 0], { dx: -10, dy: -12, c: '#556' }); g.text('y', [0, v.y1], { dx: 12, dy: 10, c: '#556' }); g.text('O', [0, 0], { dx: -9, dy: 10, c: '#556', size: 12 });
      for (let x = Math.ceil(v.x0 / step) * step; x <= v.x1 - step / 2; x += step) if (Math.abs(x) > 1e-9) g.text(fmt(x), [x, 0], { dy: 12, size: 11, c: '#778' });
      for (let y = Math.ceil(v.y0 / step) * step; y <= v.y1 - step / 2; y += step) if (Math.abs(y) > 1e-9) g.text(fmt(y), [0, y], { dx: -12, size: 11, c: '#778' });
    },
    ctx,
  };
  const fmt = (x) => String(Math.round(x * 100) / 100).replace('-', '−').replace('.', ',');
  B.g = g;
  B.pt = (x, y, o = {}) => { const p = { x, y, name: o.name || '', c: o.c || '#e8590c', drag: o.drag !== false, snap: o.snap || 0, fix: o.fix }; B.pts.push(p); return p; };
  B.redraw = () => {
    ctx.clearRect(0, 0, W, H);
    if (B.opt.grid) g.grid(B.opt.grid);
    if (B.opt.axes) g.axes(B.opt.axesStep || 1);
    if (B.draw) B.draw(g);
    B.pts.forEach((p) => { if (p.hidden) return; g.dot([p.x, p.y], { r: p.drag ? 7 : 4, c: p.c }); if (p.drag) g.dot([p.x, p.y], { r: 3, c: '#fff' }); if (p.name) g.text(p.name, [p.x, p.y], { dx: 12, dy: -12, bold: 1 }); });
  };
  let drag = null;
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', (e) => {
    const [px, py] = pos(e); let best = null, bd = 22;
    B.pts.forEach((p) => { if (!p.drag || p.hidden) return; const d = Math.hypot(X(p.x) - px, Y(p.y) - py); if (d < bd) { bd = d; best = p; } });
    if (best) { drag = best; cv.setPointerCapture(e.pointerId); e.preventDefault(); }
  });
  cv.addEventListener('pointermove', (e) => {
    if (!drag) return; let [x, y] = inv(...pos(e));
    if (drag.snap) { x = Math.round(x / drag.snap) * drag.snap; y = Math.round(y / drag.snap) * drag.snap; }
    if (drag.fix) [x, y] = drag.fix(x, y);
    drag.x = x; drag.y = y; if (B.onDrag) B.onDrag(drag); B.redraw();
  });
  const up = () => (drag = null);
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.style.touchAction = 'none';
  const ro = new ResizeObserver(() => { layout(); B.redraw(); }); ro.observe(host);
  B.dispose = () => ro.disconnect();
  B.setView = (x, y) => { B.opt.x = x; B.opt.y = y; layout(); B.redraw(); };
  layout();
  return B;
}