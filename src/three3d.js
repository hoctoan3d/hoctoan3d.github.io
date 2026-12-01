// Mô hình 3D trực quan: xoay, đổi kích thước, trải hình, tạo lập bằng quay, xếp khối
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { fm, piv, frac, sq } from './util.js';

const UP = new THREE.Vector3(0, 1, 0);
const COL = { base: 0x4f8cff, side: 0xffb347, top: 0x46c98a, apex: 0xff6b8b, sphere: 0x7c6cff, cut: 0xffd23f };
const sm = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

function lbl(text, cls = '') {
  const d = document.createElement('div');
  d.className = 'v3-lbl ' + cls; d.innerHTML = text;
  return new CSS2DObject(d);
}

// ---------- Khung mô hình ----------
function makeKit(st) {
  const mats = [];
  const mat = (color) => {
    const m = new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.05,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, transparent: true, opacity: 0.93 });
    mats.push(m); return m;
  };
  const lineMat = new THREE.LineBasicMaterial({ color: 0x1d2b4f });
  const edges = (g) => new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), lineMat);
  // Mặt phẳng trong hệ toạ độ cục bộ (u, 0, v)
  const face = (pts, color) => {
    const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))));
    g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, mat(color)); m.add(edges(g)); return m;
  };
  const dash = (a, b, color = 0xd6336c) => {
    const g = new THREE.BufferGeometry().setFromPoints([a, b]);
    const l = new THREE.Line(g, new THREE.LineDashedMaterial({ color, dashSize: 0.18, gapSize: 0.1 }));
    l.computeLineDistances(); return l;
  };
  return { mats, mat, face, edges, dash, lineMat, st };
}

// Lăng trụ đứng: đáy là đa giác (mảng Vector3 trên y=0), cao h. Các mặt bên gắn bản lề vào cạnh đáy.
function prismNet(K, base, h, names) {
  const root = new THREE.Group();
  const o = base[1].clone().sub(base[0]).cross(UP), m0 = base[0].clone().add(base[1]).multiplyScalar(0.5);
  if (o.dot(m0) < 0) { base = base.slice().reverse(); names = names.slice().reverse(); }
  root.add(K.face(base.map((p) => [p.x, p.z]), COL.base));
  const hinges = []; let topH;
  base.forEach((P, i) => {
    const Q = base[(i + 1) % base.length], L = Q.distanceTo(P);
    const x = Q.clone().sub(P).normalize(), z = x.clone().cross(UP);
    const pv = new THREE.Group(); pv.position.copy(P);
    pv.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, UP, z));
    const hg = new THREE.Group(); pv.add(hg); root.add(pv); hinges.push(hg);
    hg.add(K.face([[0, 0], [L, 0], [L, h], [0, h]], COL.side));
    if (i === 0) {
      const tp = new THREE.Group(); tp.position.set(0, 0, h); hg.add(tp);
      topH = new THREE.Group(); tp.add(topH);
      topH.add(K.face(base.map((V) => { const d = V.clone().sub(P); return [d.dot(x), -d.dot(z)]; }), COL.top));
    }
  });
  const labels = new THREE.Group(); root.add(labels);
  base.forEach((P, i) => {
    const a = lbl(names[i]); a.position.copy(P).multiplyScalar(1.12); a.position.y = -0.15; labels.add(a);
    const b = lbl(names[i] + "'"); b.position.copy(P).multiplyScalar(1.12); b.position.y = h + 0.18; labels.add(b);
  });
  return { root, labels, apply(t) { const a = -Math.PI / 2 * (1 - t); hinges.forEach((g) => (g.rotation.x = a)); topH.rotation.x = a; } };
}

// Hình chóp đều: đáy đa giác đều tâm O, đỉnh S ở độ cao h
function pyramidNet(K, base, h, names) {
  const root = new THREE.Group();
  const o = base[1].clone().sub(base[0]).cross(UP), m0 = base[0].clone().add(base[1]).multiplyScalar(0.5);
  if (o.dot(m0) < 0) { base = base.slice().reverse(); names = names.slice().reverse(); }
  root.add(K.face(base.map((p) => [p.x, p.z]), COL.base));
  const hinges = [];
  base.forEach((P, i) => {
    const Q = base[(i + 1) % base.length], L = Q.distanceTo(P);
    const x = Q.clone().sub(P).normalize(), z = x.clone().cross(UP);
    const rin = P.dot(z), u0 = -P.dot(x), d = Math.hypot(h, rin);
    const pv = new THREE.Group(); pv.position.copy(P);
    pv.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, UP, z));
    const hg = new THREE.Group(); pv.add(hg); root.add(pv);
    hg.userData.close = Math.PI - Math.atan2(h, rin);
    hg.add(K.face([[0, 0], [L, 0], [u0, d]], i % 2 ? COL.side : 0xffc870));
    hinges.push(hg);
  });
  const labels = new THREE.Group(); root.add(labels);
  base.forEach((P, i) => { const a = lbl(names[i]); a.position.copy(P).multiplyScalar(1.14); a.position.y = -0.12; labels.add(a); });
  const S = lbl('S'); S.position.set(0, h + 0.25, 0); labels.add(S);
  // đường cao SO và trung đoạn SH
  const H = base[0].clone().add(base[1]).multiplyScalar(0.5);
  labels.add(K.dash(new THREE.Vector3(0, h, 0), new THREE.Vector3(0, 0, 0)));
  labels.add(K.dash(new THREE.Vector3(0, h, 0), H, 0x2b8a3e));
  const lo = lbl('O', 'sm'); lo.position.set(0.12, -0.1, 0.12); labels.add(lo);
  const lh = lbl('h', 'dim'); lh.position.set(0.18, h / 2, 0); labels.add(lh);
  const ld = lbl('d', 'dim g'); ld.position.copy(H).multiplyScalar(0.62); ld.position.y = h * 0.42; labels.add(ld);
  const lH = lbl('H', 'sm'); lH.position.copy(H).multiplyScalar(1.12); lH.position.y = -0.1; labels.add(lH);
  return { root, labels, apply(t) { hinges.forEach((g) => (g.rotation.x = -g.userData.close * (1 - t))); } };
}

// Lưới quay (tạo lập): profile [[x,y],...] quay quanh trục Oy, kèm hình phẳng sinh ra
function latheKit(K, profile, flat) {
  const g = new THREE.Group();
  const pts = profile.map((p) => new THREE.Vector2(p[0], p[1]));
  let mesh = null;
  const lm = K.mat(0x9bc1ff); lm.userData.fixed = true; lm.opacity = 0.55; lm.depthWrite = false;
  const gen = K.face(flat, COL.apex); // hình phẳng nằm trong mặt (u,0,v) -> xoay để thành (x,y)
  gen.rotation.x = -Math.PI / 2; const gp = new THREE.Group(); gp.add(gen); g.add(gp);
  const ys = profile.map((p) => p[1]);
  const axis = K.dash(new THREE.Vector3(0, Math.min(...ys) - 0.6, 0), new THREE.Vector3(0, Math.max(...ys) + 0.6, 0), 0x333333);
  g.add(axis);
  return {
    g,
    set(q) {
      if (mesh) { g.remove(mesh); mesh.geometry.dispose(); }
      const len = Math.max(0.001, q * Math.PI * 2);
      const geo = new THREE.LatheGeometry(pts, 72, 0, len);
      mesh = new THREE.Mesh(geo, lm); g.add(mesh);
      gp.rotation.y = len - Math.PI / 2;
    },
  };
}

function setVis(obj, v) { if (obj) obj.visible = v; }

// ---------- Danh sách mô hình ----------
export const MODELS = {
  'hop-cn': {
    name: 'Hình hộp chữ nhật', grade: 7,
    params: [['a', 'Chiều dài a', 1, 8, 1, 4], ['b', 'Chiều rộng b', 1, 6, 1, 3], ['c', 'Chiều cao c', 1, 6, 1, 2]],
    anims: ['t', 'k'],
    build: (K, P) => boxModel(K, P.a, P.b, P.c),
    info: (P) => boxInfo(P.a, P.b, P.c),
  },
  'lap-phuong': {
    name: 'Hình lập phương', grade: 7,
    params: [['a', 'Cạnh a', 1, 6, 1, 3]], anims: ['t', 'k'],
    build: (K, P) => boxModel(K, P.a, P.a, P.a),
    info: (P) => `<p>Lập phương có 6 mặt là hình vuông bằng nhau, 12 cạnh bằng nhau, 8 đỉnh.</p>
      <div class="fx">S<sub>xq</sub> = 4a² = 4·${P.a}² = <b>${fm(4 * P.a * P.a)}</b> (đvdt)</div>
      <div class="fx">S<sub>tp</sub> = 6a² = <b>${fm(6 * P.a * P.a)}</b> (đvdt)</div>
      <div class="fx">V = a³ = ${P.a}³ = <b>${fm(P.a ** 3)}</b> (đvtt)</div>`,
  },
  'lt-tamgiac': {
    name: 'Lăng trụ đứng tam giác', grade: 7,
    params: [['a', 'Cạnh góc vuông a', 1, 6, 0.5, 3], ['b', 'Cạnh góc vuông b', 1, 6, 0.5, 4], ['h', 'Chiều cao h', 1, 7, 0.5, 5]],
    anims: ['t'],
    build: (K, P) => {
      const G = new THREE.Vector3(P.a / 3, 0, -P.b / 3);
      const base = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(P.a, 0, 0), new THREE.Vector3(0, 0, -P.b)].map((v) => v.sub(G));
      const n = prismNet(K, base, P.h, ['A', 'B', 'C']);
      return { ...n, dims: [[`h = ${fm(P.h)}`, new THREE.Vector3(base[0].x - 0.3, P.h / 2, base[0].z + 0.2)]] };
    },
    info: (P) => { const c = Math.hypot(P.a, P.b), S = P.a * P.b / 2, C = P.a + P.b + c;
      return `<p>Đáy là tam giác vuông có hai cạnh góc vuông ${fm(P.a)} và ${fm(P.b)}, cạnh còn lại ≈ ${fm(c)}.</p>
      <div class="fx">Chu vi đáy C = ${fm(P.a)} + ${fm(P.b)} + ${fm(c)} ≈ ${fm(C)}</div>
      <div class="fx">S<sub>xq</sub> = C·h ≈ ${fm(C)}·${fm(P.h)} ≈ <b>${fm(C * P.h)}</b> (đvdt)</div>
      <div class="fx">S<sub>đáy</sub> = ${frac('1', '2')}·a·b = ${fm(S)}</div>
      <div class="fx">V = S<sub>đáy</sub>·h = ${fm(S)}·${fm(P.h)} = <b>${fm(S * P.h)}</b> (đvtt)</div>`; },
  },
  'lt-tugiac': {
    name: 'Lăng trụ đứng tứ giác (đáy hình thang cân)', grade: 7,
    params: [['a', 'Đáy lớn a', 5, 9, 0.5, 6], ['b', 'Đáy nhỏ b', 1, 4.5, 0.5, 3], ['t', 'Chiều cao hình thang', 1, 5, 0.5, 2.5], ['h', 'Chiều cao lăng trụ h', 1, 7, 0.5, 4]],
    anims: ['t'],
    build: (K, P) => {
      const base = [[-P.a / 2, P.t / 2], [P.a / 2, P.t / 2], [P.b / 2, -P.t / 2], [-P.b / 2, -P.t / 2]].map((p) => new THREE.Vector3(p[0], 0, p[1]));
      return prismNet(K, base, P.h, ['A', 'B', 'C', 'D']);
    },
    info: (P) => { const s = Math.hypot((P.a - P.b) / 2, P.t), C = P.a + P.b + 2 * s, S = (P.a + P.b) * P.t / 2;
      return `<p>Cạnh bên của hình thang ≈ ${fm(s)}.</p>
      <div class="fx">Chu vi đáy C ≈ ${fm(C)}</div>
      <div class="fx">S<sub>xq</sub> = C·h ≈ <b>${fm(C * P.h)}</b> (đvdt)</div>
      <div class="fx">S<sub>đáy</sub> = ${frac('(a + b)·t', '2')} = ${fm(S)}</div>
      <div class="fx">V = S<sub>đáy</sub>·h = <b>${fm(S * P.h)}</b> (đvtt)</div>`; },
  },
  'chop-tamgiac': {
    name: 'Hình chóp tam giác đều', grade: 8,
    params: [['a', 'Cạnh đáy a', 1, 6, 0.5, 4], ['h', 'Chiều cao h', 1, 7, 0.5, 4]], anims: ['t'],
    build: (K, P) => {
      const R = P.a / Math.sqrt(3);
      const base = [210, 330, 90].map((d) => new THREE.Vector3(R * Math.cos(d * Math.PI / 180), 0, -R * Math.sin(d * Math.PI / 180)));
      return pyramidNet(K, base, P.h, ['A', 'B', 'C']);
    },
    info: (P) => { const r = P.a * Math.sqrt(3) / 6, d = Math.hypot(P.h, r), S = P.a * P.a * Math.sqrt(3) / 4, p = 1.5 * P.a;
      return `<p>Đáy là tam giác đều, 3 mặt bên là tam giác cân bằng nhau. <b>d</b> là trung đoạn (đường cao mặt bên).</p>
      <div class="fx">Trung đoạn d ≈ ${fm(d)}</div>
      <div class="fx">S<sub>xq</sub> = p·d = ${fm(p)}·${fm(d)} ≈ <b>${fm(p * d)}</b> <small>(p: nửa chu vi đáy)</small></div>
      <div class="fx">S<sub>đáy</sub> = ${frac('a²√3', '4')} ≈ ${fm(S)}</div>
      <div class="fx">V = ${frac('1', '3')}·S<sub>đáy</sub>·h ≈ <b>${fm(S * P.h / 3)}</b> (đvtt)</div>`; },
  },
  'chop-tugiac': {
    name: 'Hình chóp tứ giác đều', grade: 8,
    params: [['a', 'Cạnh đáy a', 1, 6, 0.5, 4], ['h', 'Chiều cao h', 1, 7, 0.5, 3]], anims: ['t'],
    build: (K, P) => {
      const s = P.a / 2;
      const base = [[-s, s], [s, s], [s, -s], [-s, -s]].map((p) => new THREE.Vector3(p[0], 0, p[1]));
      return pyramidNet(K, base, P.h, ['A', 'B', 'C', 'D']);
    },
    info: (P) => { const d = Math.hypot(P.h, P.a / 2), p = 2 * P.a;
      return `<p>Đáy là hình vuông, 4 mặt bên là tam giác cân bằng nhau. Hình chiếu của đỉnh S xuống đáy là tâm O của hình vuông.</p>
      <div class="fx">Trung đoạn d = ${sq('h² + (a/2)²')} ≈ ${fm(d)}</div>
      <div class="fx">S<sub>xq</sub> = p·d = ${fm(p)}·${fm(d)} ≈ <b>${fm(p * d)}</b></div>
      <div class="fx">V = ${frac('1', '3')}·a²·h = ${frac('1', '3')}·${fm(P.a)}²·${fm(P.h)} ≈ <b>${fm(P.a * P.a * P.h / 3)}</b> (đvtt)</div>`; },
  },
  tru: {
    name: 'Hình trụ', grade: 9,
    params: [['r', 'Bán kính đáy r', 0.5, 4, 0.5, 2], ['h', 'Chiều cao h', 1, 7, 0.5, 4]], anims: ['t', 'q'],
    build: (K, P) => cylinderModel(K, P.r, P.h),
    info: (P) => `<p>Quay hình chữ nhật một vòng quanh một cạnh cố định ta được hình trụ. Mặt xung quanh trải ra là hình chữ nhật có chiều dài bằng chu vi đáy 2πr.</p>
      <div class="fx">S<sub>xq</sub> = 2πrh = <b>${piv(2 * P.r * P.h)}</b></div>
      <div class="fx">S<sub>tp</sub> = 2πrh + 2πr² = ${piv(2 * P.r * P.h + 2 * P.r * P.r)}</div>
      <div class="fx">V = πr²h = <b>${piv(P.r * P.r * P.h)}</b></div>`,
  },
  non: {
    name: 'Hình nón', grade: 9,
    params: [['r', 'Bán kính đáy r', 0.5, 4, 0.5, 3], ['h', 'Chiều cao h', 1, 7, 0.5, 4]], anims: ['t', 'q'],
    build: (K, P) => coneModel(K, P.r, P.h),
    info: (P) => { const l = Math.hypot(P.r, P.h);
      return `<p>Quay tam giác vuông một vòng quanh một cạnh góc vuông ta được hình nón. Mặt xung quanh trải ra là một hình quạt có bán kính bằng đường sinh l.</p>
      <div class="fx">Đường sinh l = ${sq('r² + h²')} = ${fm(l)}</div>
      <div class="fx">S<sub>xq</sub> = πrl = <b>${piv(P.r * l)}</b></div>
      <div class="fx">V = ${frac('1', '3')}πr²h = <b>${piv(P.r * P.r * P.h / 3)}</b></div>
      <div class="fx">Góc ở tâm hình quạt = ${frac('360°·r', 'l')} ≈ ${fm(360 * P.r / l, 1)}°</div>`; },
  },
  cau: {
    name: 'Hình cầu', grade: 9,
    params: [['R', 'Bán kính R', 1, 4, 0.5, 2]], anims: ['c', 'q'],
    build: (K, P) => sphereModel(K, P.R),
    info: (P) => `<p>Quay nửa hình tròn một vòng quanh đường kính ta được hình cầu. Cắt hình cầu bởi mặt phẳng đi qua tâm được <b>hình tròn lớn</b> bán kính R.</p>
      <div class="fx">S<sub>mặt cầu</sub> = 4πR² = <b>${piv(4 * P.R * P.R)}</b></div>
      <div class="fx">V = ${frac('4', '3')}πR³ = <b>${piv(4 * P.R ** 3 / 3)}</b></div>`,
  },
  'lap-phuong-tong': {
    name: 'Lập phương của một tổng (a + b)³', grade: 8,
    params: [['a', 'a', 1, 4, 0.5, 2.5], ['b', 'b', 0.5, 3, 0.5, 1.5]], anims: ['x'],
    build: (K, P) => cubeSumModel(K, P.a, P.b),
    info: (P) => `<p>Khối lập phương cạnh a + b tách thành 8 khối: 1 khối a³ (đỏ), 3 khối a²b (xanh lá), 3 khối ab² (vàng), 1 khối b³ (xanh dương).</p>
      <div class="fx">(a + b)³ = a³ + 3a²b + 3ab² + b³</div>
      <div class="fx">${fm(P.a + P.b)}³ = ${fm(P.a ** 3)} + ${fm(3 * P.a * P.a * P.b)} + ${fm(3 * P.a * P.b * P.b)} + ${fm(P.b ** 3)} = <b>${fm((P.a + P.b) ** 3)}</b></div>`,
  },
};

function boxInfo(a, b, c) {
  return `<p>Hình hộp chữ nhật có 6 mặt là hình chữ nhật, 8 đỉnh, 12 cạnh. Bật "Xếp khối" để đếm số khối lập phương 1 đơn vị.</p>
  <div class="fx">S<sub>xq</sub> = 2(a + b)·c = 2(${a} + ${b})·${c} = <b>${fm(2 * (a + b) * c)}</b> (đvdt)</div>
  <div class="fx">S<sub>tp</sub> = S<sub>xq</sub> + 2ab = <b>${fm(2 * (a + b) * c + 2 * a * b)}</b> (đvdt)</div>
  <div class="fx">V = a·b·c = ${a}·${b}·${c} = <b>${fm(a * b * c)}</b> (đvtt)</div>`;
}

function boxModel(K, a, b, c) {
  const base = [[-a / 2, b / 2], [a / 2, b / 2], [a / 2, -b / 2], [-a / 2, -b / 2]].map((p) => new THREE.Vector3(p[0], 0, p[1]));
  const n = prismNet(K, base, c, ['A', 'B', 'C', 'D']);
  // khối lập phương đơn vị
  const na = Math.round(a), nb = Math.round(b), nc = Math.round(c), N = na * nb * nc;
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.94, 0.94, 0.94), new THREE.MeshStandardMaterial({ color: 0x7c6cff, roughness: 0.5 }), N);
  const mtx = new THREE.Matrix4(), col = new THREE.Color(); let i = 0;
  for (let y = 0; y < nc; y++) for (let z = 0; z < nb; z++) for (let x = 0; x < na; x++) {
    mtx.makeTranslation(-a / 2 + x + 0.5, y + 0.5, b / 2 - z - 0.5); im.setMatrixAt(i, mtx);
    im.setColorAt(i, col.setHSL(0.68 - (y % 2) * 0.1, 0.65, 0.62)); i++;
  }
  n.root.add(im); im.count = 0;
  const dims = [[`a = ${a}`, new THREE.Vector3(0, -0.35, b / 2 + 0.25)], [`b = ${b}`, new THREE.Vector3(a / 2 + 0.45, -0.3, 0)], [`c = ${c}`, new THREE.Vector3(a / 2 + 0.4, c / 2, b / 2 + 0.2)]];
  return { ...n, dims, cubes: im, N,
    applyK(k, K) { im.count = Math.round(k * N); K.mats.forEach((m) => { if (!m.userData.fixed) { m.opacity = k > 0 ? 0.22 : (m.userData.op ?? m.opacity); m.depthWrite = k > 0 ? false : !K.st.transp; } }); return im.count; } };
}

function cylinderModel(K, r, h) {
  const root = new THREE.Group(), SU = 96, SV = 6;
  const geo = new THREE.PlaneGeometry(1, 1, SU, SV);
  const lat = new THREE.Mesh(geo, K.mat(COL.side)); root.add(lat);
  const ring = (y) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((SU + 1) * 3), 3)); const l = new THREE.Line(g, K.lineMat); l.userData.y = y; root.add(l); return l; };
  const rings = [ring(0), ring(h)];
  const disc = (y, sign) => {
    const pv = new THREE.Group(); pv.position.set(0, y, r); root.add(pv);
    const g = new THREE.CircleGeometry(r, 64); g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, K.mat(sign > 0 ? COL.top : COL.base)); m.position.set(0, 0, -r); m.add(K.edges(g)); pv.add(m);
    pv.userData.s = sign; return pv;
  };
  const discs = [disc(0, -1), disc(h, 1)];
  const lab = new THREE.Group(); root.add(lab);
  lab.add(K.dash(new THREE.Vector3(0, 0, 0), new THREE.Vector3(r, 0, 0)));
  lab.add(K.dash(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, h, 0), 0x333333));
  const lr = lbl('r', 'dim'); lr.position.set(r / 2, 0.15, 0); lab.add(lr);
  const lh = lbl('h', 'dim'); lh.position.set(-0.2, h / 2, 0); lab.add(lh);
  const L = latheKit(K, [[0, 0], [r, 0], [r, h], [0, h]], [[0, 0], [r, 0], [r, h], [0, h]]);
  root.add(L.g);
  const set = (t) => {
    const R = t < 0.999 ? r / (1 - t) : 0, pos = geo.attributes.position;
    for (let j = 0; j <= SV; j++) for (let i = 0; i <= SU; i++) {
      const s = -Math.PI * r + (2 * Math.PI * r * i) / SU, k = j * (SU + 1) + i;
      const x = R ? R * Math.sin(s / R) : s, z = R ? r - R + R * Math.cos(s / R) : r;
      pos.setXYZ(k, x, h * (1 - j / SV), z);
    }
    pos.needsUpdate = true; geo.computeVertexNormals();
    rings.forEach((l) => { const p = l.geometry.attributes.position; for (let i = 0; i <= SU; i++) { const k = i; p.setXYZ(k, pos.getX(k), l.userData.y, pos.getZ(k)); } p.needsUpdate = true; });
    discs.forEach((d) => (d.rotation.x = d.userData.s * (Math.PI / 2) * t));
  };
  return { root, labels: lab, apply(t) { set(t); }, lathe: L, solid: [lat, ...rings, ...discs] };
}

function coneModel(K, r, h) {
  const root = new THREE.Group(), SU = 96, SV = 12, l = Math.hypot(r, h);
  const geo = new THREE.PlaneGeometry(1, 1, SU, SV);
  const lat = new THREE.Mesh(geo, K.mat(COL.side)); root.add(lat);
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((SU + 1) * 3), 3));
  const ring = new THREE.Line(rg, K.lineMat); root.add(ring);
  const pv = new THREE.Group(); root.add(pv);
  const g = new THREE.CircleGeometry(r, 64); g.rotateX(-Math.PI / 2);
  const dm = new THREE.Mesh(g, K.mat(COL.base)); dm.position.set(0, -0.002, -r); dm.add(K.edges(g)); pv.add(dm);
  const lab = new THREE.Group(); root.add(lab);
  lab.add(K.dash(new THREE.Vector3(0, 0, 0), new THREE.Vector3(r, 0, 0)));
  lab.add(K.dash(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, h, 0), 0x333333));
  lab.add(K.dash(new THREE.Vector3(0, h, 0), new THREE.Vector3(r, 0, 0), 0x2b8a3e));
  const a = lbl('r', 'dim'); a.position.set(r / 2, 0.15, 0); lab.add(a);
  const b = lbl('h', 'dim'); b.position.set(-0.2, h / 2, 0); lab.add(b);
  const c = lbl('l', 'dim g'); c.position.set(r / 2 + 0.2, h / 2 + 0.1, 0); lab.add(c);
  const L = latheKit(K, [[0, 0], [r, 0], [0, h]], [[0, 0], [r, 0], [0, h]]); root.add(L.g);
  const set = (t) => {
    const rt = r + (l - r) * t, ht = Math.sqrt(Math.max(0, l * l - rt * rt)), pos = geo.attributes.position;
    for (let j = 0; j <= SV; j++) for (let i = 0; i <= SU; i++) {
      const psi = -Math.PI + (2 * Math.PI * i) / SU, phi = (psi * r) / rt, rho = l * (1 - j / SV), rad = (rho * rt) / l;
      pos.setXYZ(j * (SU + 1) + i, rad * Math.sin(phi), ht * (1 - rho / l), rad * Math.cos(phi));
    }
    pos.needsUpdate = true; geo.computeVertexNormals();
    for (let i = 0; i <= SU; i++) rg.attributes.position.setXYZ(i, pos.getX(i), pos.getY(i), pos.getZ(i));
    rg.attributes.position.needsUpdate = true;
    pv.position.set(0, 0, rt); pv.rotation.x = Math.PI * t;
  };
  return { root, labels: lab, apply(t) { set(t); }, lathe: L, solid: [lat, ring, pv] };
}

function sphereModel(K, R) {
  const root = new THREE.Group(); root.position.y = R;
  const top = new THREE.Group(), bot = new THREE.Group(); root.add(top, bot);
  const hs = (a) => { const g = new THREE.SphereGeometry(R, 64, 32, 0, Math.PI * 2, a, Math.PI / 2); return new THREE.Mesh(g, K.mat(COL.sphere)); };
  top.add(hs(0)); bot.add(hs(Math.PI / 2));
  const cut = () => { const g = new THREE.CircleGeometry(R, 64); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, K.mat(COL.cut)); m.add(K.edges(g)); return m; };
  const c1 = cut(), c2 = cut(); top.add(c1); bot.add(c2); c1.visible = c2.visible = false;
  const eq = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.EllipseCurve(0, 0, R, R).getPoints(96)), K.lineMat);
  eq.rotation.x = Math.PI / 2; root.add(eq);
  const lab = new THREE.Group(); root.add(lab);
  lab.add(K.dash(new THREE.Vector3(0, 0, 0), new THREE.Vector3(R, 0, 0)));
  const a = lbl('R', 'dim'); a.position.set(R / 2, 0.18, 0); lab.add(a);
  const o = lbl('O', 'sm'); o.position.set(-0.15, 0.1, 0); lab.add(o);
  const pts = []; for (let i = 0; i <= 48; i++) { const f = -Math.PI / 2 + (Math.PI * i) / 48; pts.push([R * Math.cos(f), R * Math.sin(f)]); }
  const L = latheKit(K, pts, pts); L.g.position.y = 0; root.add(L.g);
  return { root, labels: lab, lathe: L, solid: [top, bot, eq],
    apply() {}, applyC(c) { top.position.set(0, c * R * 0.9, -c * R * 0.6); top.rotation.x = -c * 0.9; c1.visible = c2.visible = c > 0.01; eq.visible = c < 0.01; } };
}

function cubeSumModel(K, a, b) {
  const root = new THREE.Group(), blocks = [];
  const sz = (s) => (s ? b : a), off = (s) => (s ? a + b / 2 : a / 2);
  for (let i = 0; i < 8; i++) {
    const sx = i & 1, sy = (i >> 1) & 1, sz2 = (i >> 2) & 1, nb = sx + sy + sz2;
    const color = [0xf25f5c, 0x46c98a, 0xffd23f, 0x4f8cff][nb];
    const g = new THREE.BoxGeometry(sz(sx), sz(sy), sz(sz2));
    const m = new THREE.Mesh(g, K.mat(color)); m.add(K.edges(g));
    const home = new THREE.Vector3(off(sx) - (a + b) / 2, off(sy), off(sz2) - (a + b) / 2);
    m.position.copy(home); m.userData = { home, dir: new THREE.Vector3(sx ? 1 : -1, sy ? 1 : -0.2, sz2 ? 1 : -1) };
    const t = lbl(['a³', 'a²b', 'ab²', 'b³'][nb], 'blk'); m.add(t);
    root.add(m); blocks.push(m);
  }
  return { root, labels: new THREE.Group(), apply() {}, applyX(x) { blocks.forEach((m) => m.position.copy(m.userData.home).addScaledVector(m.userData.dir, x * 1.2)); } };
}

// ---------- Trình xem 3D ----------
const ANIM = { t: 'Trải hình (khai triển)', q: 'Tạo lập bằng cách quay', k: 'Xếp khối lập phương 1 đơn vị', c: 'Cắt đôi qua tâm', x: 'Tách các khối' };

export function mount3D(host, id, onReady) {
  const M = MODELS[id];
  host.innerHTML = `<div class="v3"><div class="v3-view"><div class="v3-hint">Kéo để xoay · Cuộn/chụm để phóng to</div><div class="v3-fail" hidden>Máy này chưa bật WebGL nên không vẽ được 3D. Hãy mở bằng Chrome hoặc Edge bản mới.</div></div>
    <div class="v3-side"><h3>${M.name}</h3><div class="v3-ctrl"></div><div class="v3-tg"></div><div class="v3-info"></div></div></div>`;
  const view = host.querySelector('.v3-view'), ctrl = host.querySelector('.v3-ctrl'), info = host.querySelector('.v3-info');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { host.querySelector('.v3-fail').hidden = false; return { dispose() {} }; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  view.appendChild(renderer.domElement);
  const lr = new CSS2DRenderer(); lr.domElement.className = 'v3-labels'; view.appendChild(lr.domElement);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8899bb, 1.6));
  const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(6, 10, 8); scene.add(dl);
  const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 500);
  const oc = new OrbitControls(cam, renderer.domElement); oc.enableDamping = true;
  const st = { P: Object.fromEntries(M.params.map((p) => [p[0], p[5]])), t: 0, q: 1, k: 0, c: 0, x: 0, labels: true, transp: false, spin: false };
  let K, cur, dims = [];
  const clearLabels = (o) => o.traverse((c) => { if (c.isCSS2DObject) c.element.remove(); });
  const disposeTree = (o) => o.traverse((c) => { if (c.geometry) c.geometry.dispose(); if (c.material && c.material.dispose) c.material.dispose(); });

  function rebuild(refit) {
    if (cur) { scene.remove(cur.root); clearLabels(cur.root); disposeTree(cur.root); }
    K = makeKit(st); cur = M.build(K, st.P);
    dims = (cur.dims || []).map(([t, p]) => { const o = lbl(t, 'dim'); o.position.copy(p); cur.root.add(o); return o; });
    scene.add(cur.root); applyAll();
    if (refit) fit();
    info.innerHTML = M.info(st.P);
  }
  function applyAll() {
    const op = st.transp ? 0.42 : 0.93;
    K.mats.forEach((m) => { if (m.userData.fixed) return; m.userData.op = op; m.opacity = op; m.depthWrite = !st.transp; });
    cur.apply(st.t);
    if (cur.applyK) { const n = cur.applyK(st.k, K); kOut.textContent = st.k > 0 ? `Đã xếp ${n}/${cur.N} khối` : ''; }
    if (cur.applyC) cur.applyC(st.c);
    if (cur.applyX) cur.applyX(st.x);
    const lathe = cur.lathe && st.q < 0.999;
    if (cur.lathe) { cur.lathe.g.visible = lathe; if (lathe) cur.lathe.set(st.q); (cur.solid || []).forEach((o) => setVis(o, !lathe)); }
    const closed = st.t < 0.01 && !lathe && st.c < 0.01;
    setVis(cur.labels, st.labels && closed); dims.forEach((d) => (d.visible = st.labels && closed));
    keepInView();
  }
  // Tự lùi camera để thấy trọn hình khi trải ra (không tự phóng to lại)
  const bx = new THREE.Box3(), sp = new THREE.Sphere(), tmp = new THREE.Vector3();
  function keepInView() {
    bx.setFromObject(cur.root); if (bx.isEmpty()) return; bx.getBoundingSphere(sp);
    oc.target.lerp(sp.center, 0.6);
    const need = (sp.radius / Math.sin((cam.fov * Math.PI) / 360)) * 1.08, d = cam.position.distanceTo(oc.target);
    if (d < need) { tmp.copy(cam.position).sub(oc.target).setLength(need); cam.position.copy(oc.target).add(tmp); }
  }
  function fit() {
    const s = Math.max(...Object.values(st.P)) * (id === 'lap-phuong-tong' ? 1.2 : 1) + 1;
    cam.position.set(s * 1.5, s * 1.25, s * 2.1); oc.target.set(0, id === 'cau' ? st.P.R : s * 0.3, 0); oc.update();
  }
  // Điều khiển
  const slider = (key, label, min, max, step, val, onIn) => {
    const w = document.createElement('label'); w.className = 'sl';
    w.innerHTML = `<span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><output>${fm(+val)}</output>`;
    const inp = w.querySelector('input'), out = w.querySelector('output');
    inp.addEventListener('input', () => { out.textContent = fm(+inp.value); onIn(+inp.value); });
    ctrl.appendChild(w); return inp;
  };
  M.params.forEach(([k, label, min, max, step, val]) => slider(k, label, min, max, step, val, (v) => { st.P[k] = v; rebuild(false); }));
  const animIn = {};
  M.anims.forEach((a) => {
    animIn[a] = slider(a, ANIM[a], 0, 1, 0.01, a === 'q' ? 1 : 0, (v) => {
      st[a] = v; st.last = a;
      M.anims.forEach((b) => { if (b !== a) { const def = b === 'q' ? 1 : 0; if (st[b] !== def) { st[b] = def; animIn[b].value = def; animIn[b].nextElementSibling.textContent = fm(def); } } });
      applyAll();
    });
    animIn[a].parentElement.classList.add('anim');
  });
  const kOut = document.createElement('div'); kOut.className = 'v3-k'; ctrl.appendChild(kOut);
  const tg = host.querySelector('.v3-tg');
  const toggle = (key, label) => { const b = document.createElement('button'); b.className = 'chip' + (st[key] ? ' on' : ''); b.textContent = label;
    b.onclick = () => { st[key] = !st[key]; b.classList.toggle('on', st[key]); applyAll(); }; tg.appendChild(b); };
  toggle('labels', 'Tên đỉnh, kích thước'); toggle('transp', 'Trong suốt'); toggle('spin', 'Tự xoay');
  const play = document.createElement('button'); play.className = 'chip play'; play.textContent = '▶ Chạy hiệu ứng';
  let anim = null;
  play.onclick = () => {
    const a = st.last || M.anims[0], inp = animIn[a]; const from = a === 'q' ? 0 : +inp.value > 0.5 ? 1 : 0, to = 1 - from; const t0 = performance.now();
    anim = (now) => { const p = Math.min(1, (now - t0) / 2200), v = from + (to - from) * sm(0, 1, p); inp.value = v; inp.dispatchEvent(new Event('input')); if (p >= 1) anim = null; };
  };
  tg.appendChild(play);
  // Vòng vẽ
  const ro = new ResizeObserver(() => { const w = view.clientWidth, h = view.clientHeight; if (!w || !h) return; renderer.setSize(w, h); lr.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); });
  ro.observe(view);
  let raf;
  const loop = (now) => { raf = requestAnimationFrame(loop); if (anim) anim(now); if (st.spin && cur) cur.root.rotation.y += 0.006; oc.update(); renderer.render(scene, cam); lr.render(scene, cam); };
  rebuild(true); raf = requestAnimationFrame(loop);
  if (onReady) onReady({ st, applyAll, animIn });
  return { dispose() { cancelAnimationFrame(raf); ro.disconnect(); if (cur) { clearLabels(cur.root); disposeTree(cur.root); } oc.dispose(); renderer.dispose(); host.innerHTML = ''; }, st, animIn };
}