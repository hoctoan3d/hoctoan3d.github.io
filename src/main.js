// Ứng dụng Học Toán 3D – Toán THCS lớp 6–9 theo 4 mục tiêu
import { GRADES, ALL, byId, MACH } from './content.js';
import { MODELS, mount3D } from './three3d.js';
import { mount2D } from './w2d.js';
import { mountDesmos } from './desmos.js';
import { mountExam } from './exam.js';
import { ROOT_TRACKS, EXAM_PRESETS, THI10_TOPICS, HSG_MODULES, buildDiagnosticQuestions, buildExamQuestions, buildThi10Exam, buildHsgArena } from './goals-data.js';
import { LESSONS, getLessonData } from './lessons.js';
import { LEVELS, getGeneratorsByLevel } from './levels.js';
import { currentUser, logoutUser, renderAuthScreen, logStudy, getStudyLogs, isLessonDone, markLessonDone, isRealExamDone, markRealExamDone, getTopicLevel, unlockTopicLevel, pullCloudAccount, syncCloudSnapshot } from './auth.js';
import { REAL_EXAMS, REAL_EXAM_CATS, REAL_CAT_LABEL, getRealExamById, buildRealExamQuiz } from './real-exams.js';
import { getCloudStatus, onCloudStatus, pingCloud, fetchCloudExams } from './db.js';
import { store, fm, esc, numOk } from './util.js';
import { recordMiss, recordHit, dueRefs, deckList, resolveRef, refTopic, ERR_TYPES, recordErrType, getErrStats, firstStep, mixedRefs, BOX_DAYS } from './smart.js';
import { DETECTIVE } from './detective.js';
import { MOCK_EXAMS } from './mock-exams.js';
import { mountTeacherPage } from './teacher.js';

const VERSION = '2.4.0';
const CLOUD_EXAMS_TTL_MS = 12 * 3600 * 1000;
const app = document.getElementById('app');
let live = null;
const BASE_EXAMS = [...REAL_EXAMS, ...MOCK_EXAMS];
let examCatalog = BASE_EXAMS.slice();
const EXAM_CATS = [...REAL_EXAM_CATS, { key: 'cau-truc', label: 'Đề luyện theo cấu trúc', color: '#d97706' }];
const CAT_LABEL = { ...REAL_CAT_LABEL, 'cau-truc': ['🧩 Đề luyện theo cấu trúc', '#d97706'] };
const free = () => { if (live) { live.dispose(); live = null; } };
const stars = (id) => store.get('best:' + id, 0);
const starStr = (n, max = 3) => '★'.repeat(n) + '☆'.repeat(max - n);
const LOP_COLOR = { 6: '#4f8cff', 7: '#ff8c42', 8: '#2bb673', 9: '#9b6cff' };
const MODEL_OF = {};
ALL.forEach((c) => c.viz.forEach((v) => { if (v[0] === '3d' && !MODEL_OF[v[1]]) MODEL_OF[v[1]] = c.id; }));

const WIDGET_NAMES = {
  'truc-so': 'Trục số', 'chia-het': 'Ước và bội', 'hinh-phang': 'Hình phẳng', 'doi-xung': 'Đối xứng',
  'phan-so': 'Phân số', goc: 'Góc', 'xac-suat': 'Xác suất', 'can-bac-hai': 'Căn bậc hai',
  'bieu-do': 'Biểu đồ', 'song-song': 'Song song', 'tam-giac': 'Tam giác', 'do-thi': 'Đồ thị',
  'dien-tich': 'Diện tích', 'tu-giac': 'Tứ giác', thales: 'Thalès', pytago: 'Pythagore',
  'luong-giac': 'Lượng giác', 'duong-tron': 'Đường tròn',
};

// ---------- Khung chung ----------
function header(active) {
  const u = currentUser();
  const cs = getCloudStatus();
  const cloudLabel = cs.status === 'ok' ? '☁️ Cloud' : cs.status === 'syncing' ? '🔄 Sync' : cs.status === 'offline' ? '📴 Offline' : '☁️ …';
  const nav = [
    ['#home', 'Trang chủ', 'home'],
    ['#goc', 'Lấy lại gốc', 'goc'],
    ['#kiem-tra', 'Đề kiểm tra', 'kt'],
    ['#kho-de', 'Kho đề thi', 'kd'],
    ['#thi-10', 'Thi vào 10', 't10'],
    ['#hsg', 'Thi HSG', 'hsg'],
    ['#3d', 'Phòng 3D & Đồ thị', '3d'],
    ['#on-tap', 'Ôn tập', 'ot'],
    ['#tien-do', 'Tiến độ & Lịch sử', 'td'],
    ['#giao-vien', 'Giáo viên', 'gv'],
  ];
  const userBtn = u
    ? `<a class="user-pill" href="#tai-khoan" title="Đổi học sinh hoặc đăng xuất">👤 ${esc(u.name)} · L${u.grade}</a>`
    : `<a class="user-pill" href="#tai-khoan">🔑 Đăng nhập</a>`;
  return `<header class="top"><a class="brand" href="#home"><svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true"><path d="M32 6 56 19v26L32 58 8 45V19z" fill="#4f8cff"/><path d="M32 6 56 19 32 32 8 19z" fill="#8fb6ff"/><path d="M32 32v26L8 45V19z" fill="#2f6be0"/><text x="32" y="44" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Segoe UI,Arial">3D</text></svg><span>Học Toán 3D</span></a>
  <nav>${nav.map(([h, t, k]) => `<a href="${h}" class="${active === k ? 'on' : ''}">${t}</a>`).join('')}</nav><div class="top-right"><span class="cloud-pill ${cs.status}" id="cloudBadge" title="${esc(cs.msg)}">${cloudLabel}</span>${userBtn}</div></header>`;
}
const footer = () => `<footer>Học Toán 3D v${VERSION} · Bám mục lục SGK Toán 6–9 bộ <i>Kết nối tri thức với cuộc sống</i> · 151 bài học chi tiết, 3 cấp độ luyện tập, Kho 14 đề thi thật/chuyên/HSG, Ôn tập ngắt quãng, Thám tử lỗi sai, Góc giáo viên & đồng bộ Cloud Supabase.</footer>`;

function gradeProgress(g) {
  const L = GRADES.find((x) => x.g === g).list;
  return [L.reduce((a, c) => a + stars(c.id), 0), L.length * 3];
}

const modelCard = (id, M) => `<a class="mcard" href="#3d-${id}"><span class="mic">${({ 'hop-cn': '📦', 'lap-phuong': '🧊', 'lt-tamgiac': '🔺', 'lt-tugiac': '🏠', 'chop-tamgiac': '⛰️', 'chop-tugiac': '🔼', tru: '🥫', non: '🍦', cau: '⚽', 'lap-phuong-tong': '🧩' })[id] || '🔷'}</span><b>${M.name}</b><small>Lớp ${M.grade}</small></a>`;

// ---------- Trang chủ ----------
function pageHome() {
  const u = currentUser();
  const goals = [
    ['🎯', 'Lấy lại gốc', '#4f8cff', `#goc-${u?.grade || 6}`, 'Kiểm tra chẩn đoán lỗ hổng, học chi tiết từng bài kèm lỗi hay mắc & bài tập nhỏ.', 'Vào lộ trình lấy gốc →'],
    ['📝', 'Luyện đề kiểm tra', '#2bb673', '#kiem-tra', 'Đề 15 phút, giữa kỳ, cuối kỳ có đồng hồ đếm ngược, chấm thang 10 & lưu lịch sử thi.', 'Làm đề kiểm tra →'],
    ['🎓', 'Ôn thi vào lớp 10', '#ff8c42', '#thi-10', '7 chuyên đề trọng tâm lớp 9 (căn thức, Viète, lập PT, đường tròn) & đề thi thử 90 phút.', 'Luyện thi vào 10 →'],
    ['🏆', 'Thi Học sinh giỏi', '#9b6cff', '#hsg', 'Chuyên đề Số học, Bất đẳng thức, Hình học, Tổ hợp có gợi ý từng bước & đấu trường tốc độ.', 'Chinh phục HSG →'],
  ];
  const goalCards = goals.map(([ic, t, c, href, d, cta]) => `<a class="goal-card" href="${href}" style="--c:${c}"><div class="goal-ic">${ic}</div><b>${t}</b><div class="muted">${d}</div><small>${cta}</small></a>`).join('');
  const cards = GRADES.map(({ g, list }) => {
    const [s, m] = gradeProgress(g);
    return `<a class="gcard" href="#lop-${g}" style="--c:${LOP_COLOR[g]}"><div class="gnum">${g}</div><div><b>Toán lớp ${g}</b><div class="muted">${list.length} chuyên đề</div><div class="bar"><i style="width:${(s / m) * 100}%"></i></div><small>${s}/${m} ★</small></div></a>`;
  }).join('');
  const m3 = Object.keys(MODELS).length;
  return `${header('home')}<main>
    <section class="hero">
      <div>
        <div class="tag" style="--c:#4f8cff">Xin chào ${esc(u?.name || 'bạn')} · Lớp ${u?.grade || 8}</div>
        <h1>Học Toán THCS 6–9<br>trực quan theo 4 mục tiêu</h1>
        <p>Chọn từng bài học để xem <b>kiến thức chi tiết</b>, <b>lỗi hay mắc</b> và <b>bài tập nhỏ làm ngay</b>; luyện tập nâng dần <b>3 cấp độ (Dễ → Khó)</b> và lưu toàn bộ <b>lịch sử học tập</b> riêng cho từng học sinh.</p>
        <a class="btn big" href="#lop-${u?.grade || 8}">📚 Học Toán lớp ${u?.grade || 8}</a>
        <a class="btn alt big" href="#kho-de">🏛️ Kho 14 đề thi thật & Chuyên</a>
      </div>
      <div class="hero-art" id="heroArt"></div>
    </section>
    ${todayCard()}
    <h2>Chọn mục tiêu học tập</h2>
    <div class="grid4">${goalCards}</div>
    <h2>Chọn theo khối lớp (39 chuyên đề · 151 bài SGK)</h2>
    <div class="grid4">${cards}</div>
    <h2>Công cụ trực quan 3D & Đồ thị</h2>
    <div class="grid-models">
      <a class="mcard" href="#do-thi" style="border:2px solid #cddcff"><span class="mic">📐</span><b>Vẽ đồ thị tự do</b><small>Kiểu Desmos mini</small></a>
      ${Object.entries(MODELS).slice(0, 5).map(([id, M]) => modelCard(id, M)).join('')}
    </div>
    <p class="center"><a class="btn ghost" href="#3d">Xem đủ ${m3} mô hình 3D & Đồ thị</a></p>
  </main>${footer()}`;
}

// ---------- Bộ chạy luyện tập dùng chung (cấp độ, gợi ý từng bậc, ôn tập ngắt quãng) ----------
// opts.refs: mảng mã câu (song song với gens) để ghi vào hộp Ôn tập khi sai; opts.sequential: lần lượt từng bộ sinh đề
// opts.review: đang ôn tập (đúng thì giãn lịch, sai thì quay về hộp 1); opts.tipOf(k): nhắc kiến thức cho bậc gợi ý 2
function runQuiz(el, gens, opts = {}) {
  const { backHash = '#home', backLabel = 'Ôn lại kiến thức', onFinish, title = 'Luyện tập', refs = null, sequential = false, review = false, tipOf = null, showTopic = false } = opts;
  const N = Math.min(opts.N || 10, sequential ? gens.length : Infinity);
  let i = 0, score = 0, q = null, done = false, k = 0, hintLv = 0, hintMax = 0, grads = 0;
  const draw = () => {
    if (i >= N) {
      const pct = score / N;
      const s = pct >= 1 ? 3 : pct >= 0.8 ? 2 : pct >= 0.5 ? 1 : 0;
      store.set('solved', store.get('solved', 0) + score);
      logStudy('quiz', title, `Hoàn thành ${N} câu${hintMax ? `, dùng gợi ý tới bậc ${hintMax}` : ''}`, `${score}/${N} câu`);
      const extra = onFinish ? onFinish(s, score) : '';
      if (refs) syncCloudSnapshot();
      const rv = review ? `<p class="muted">Câu đúng được giãn lịch ôn; câu sai sẽ quay lại vào ngày mai.${grads ? ` 🎓 ${grads} câu đã "tốt nghiệp" khỏi hộp ôn.` : ''}</p>` : '';
      el.innerHTML = `<div class="card result"><div class="big">${pct >= 0.8 ? '🎉' : pct >= 0.5 ? '👍' : '💪'}</div><h2>Đúng ${score}/${N} câu</h2><div class="st big">${starStr(s)}</div><p>${s === 3 ? 'Xuất sắc! Em đã nắm chắc phần này.' : s >= 1 ? 'Khá lắm! Làm thêm một lượt để đạt 3 sao nhé.' : 'Đừng nản! Xem lại phần Kiến thức và Mô hình rồi thử lại.'}</p>${rv}${extra}<div class="go"><button class="btn" id="again">Làm lượt mới</button><a class="btn ghost" href="${backHash}">${backLabel}</a></div></div>`;
      el.querySelector('#again').onclick = () => (opts.again ? opts.again() : runQuiz(el, gens, opts));
      return;
    }
    k = sequential ? i : Math.floor(Math.random() * gens.length);
    q = gens[k]();
    done = false; hintLv = 0;
    const ref = refs ? refs[k] : null;
    const tp = showTopic && ref ? refTopic(ref) : null;
    const inp = q.type === 'mc'
      ? `<div class="mc">${q.choices.map((t, j) => `<button class="opt" data-j="${j}">${'ABCD'[j]}. ${t}</button>`).join('')}</div>`
      : q.type === 'pair'
        ? `<div class="ans"><label>x = <input id="a1" inputmode="decimal" autocomplete="off"></label><label>y = <input id="a2" inputmode="decimal" autocomplete="off"></label><button class="btn" id="chk">Kiểm tra</button></div>`
        : `<div class="ans"><input id="a1" inputmode="decimal" autocomplete="off" placeholder="Nhập đáp số (ví dụ: 12; −3,5; 2/3)"><button class="btn" id="chk">Kiểm tra</button></div>`;
    el.innerHTML = `<div class="card quiz"><div class="qhead"><span>Câu ${i + 1}/${N}${review ? ' · Ôn tập' : ''}</span><span>Đúng: ${score}</span></div><div class="bar"><i style="width:${(i / N) * 100}%"></i></div>
      <div class="qtext">${q.q}</div>
      <div class="hint-ladder"><button class="chip" id="hintBtn">💡 Gợi ý bậc 1</button><div id="hintBox"></div></div>
      ${inp}<div id="fb"></div></div>`;

    const tip = q.hint || (tipOf ? tipOf(k) : '') || (ref ? (refTopic(ref)?.tip || '') : '');
    const step1 = firstStep(q.sol);
    const ladder = [
      ['Bậc 1 · Đề cho gì, hỏi gì?', 'Gạch chân các số đề cho và điều đề hỏi. Đề thuộc dạng bài nào em đã học? Viết ra nháp trước khi tính.'],
      ['Bậc 2 · Nhắc kiến thức', tip || 'Nhớ lại công thức, quy tắc của bài này rồi thử áp dụng.'],
      ['Bậc 3 · Gợi bước đầu', step1 ? `Bắt đầu như sau: ${step1} … Em làm tiếp nhé.` : 'Thay số đề cho vào công thức ở bậc 2, làm từng bước nhỏ và kiểm tra lại dấu.'],
    ];
    const hb = el.querySelector('#hintBtn'), hbox = el.querySelector('#hintBox');
    hb.addEventListener('click', () => {
      if (done || hintLv >= ladder.length) return;
      hintLv++; hintMax = Math.max(hintMax, hintLv);
      hbox.insertAdjacentHTML('beforeend', `<div class="fx hint-step"><b>${ladder[hintLv - 1][0]}:</b> ${ladder[hintLv - 1][1]}</div>`);
      hb.textContent = hintLv < ladder.length ? `🤔 Đã thử mà vẫn bí? Gợi ý bậc ${hintLv + 1}` : '✍️ Hết gợi ý – em tự làm bước cuối nhé';
      if (hintLv >= ladder.length) hb.disabled = true;
    });

    const fb = el.querySelector('#fb');
    const finish = (ok, shown) => {
      done = true;
      hb.disabled = true;
      if (ok) score++;
      if (ref) {
        if (!ok) recordMiss(ref, title);
        else if (review && recordHit(ref)) grads++;
      }
      const why = ok ? '' : `<div class="why"><span class="muted">Vì sao em sai? (chọn để ghi nhận, không bắt buộc)</span><div class="chips small">${ERR_TYPES.map(([t, l]) => `<button class="chip" data-t="${t}">${l}</button>`).join('')}</div></div>`;
      fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> ${ok ? (hintLv ? `<span class="muted">(dùng gợi ý tới bậc ${hintLv})</span>` : '') : 'Đáp án: <b>' + shown + '</b>'}${tp ? `<div class="muted">Câu này thuộc: Lớp ${tp.g} · Chương ${tp.n}. ${tp.t}</div>` : ''}<div class="sol">${q.sol}</div>${!ok && ref ? '<p class="muted">📅 Câu này đã vào mục <a href="#on-tap">Ôn tập</a>: ngày mai sẽ quay lại với số liệu mới.</p>' : ''}${why}<button class="btn" id="nx">${i + 1 < N ? 'Câu tiếp theo →' : 'Xem kết quả'}</button></div>`;
      fb.querySelectorAll('.why .chip').forEach((b) => (b.onclick = () => {
        recordErrType(b.dataset.t);
        fb.querySelector('.why').innerHTML = `<span class="ok">Đã ghi nhận: ${b.textContent}. Lần sau đọc kĩ bước đó nhé!</span>`;
      }));
      const nx = fb.querySelector('#nx');
      nx.onclick = () => { i++; draw(); };
      nx.focus();
    };
    if (q.type === 'mc') {
      el.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
        if (done) return;
        const j = +b.dataset.j;
        b.classList.add(j === q.ans ? 'right' : 'wrong');
        el.querySelectorAll('.opt')[q.ans].classList.add('right');
        finish(j === q.ans, q.choices[q.ans]);
      }));
    } else {
      const a1 = el.querySelector('#a1'), a2 = el.querySelector('#a2');
      a1.focus();
      const check = () => {
        if (done) return;
        if (q.type === 'pair') {
          const r1 = numOk(a1.value, q.ans[0]), r2 = numOk(a2.value, q.ans[1]);
          if (r1 === null || r2 === null) { fb.innerHTML = '<p class="warn">Hãy nhập đủ x và y bằng số.</p>'; return; }
          finish(r1 && r2, `(${fm(q.ans[0])}; ${fm(q.ans[1])})`);
        } else {
          const r = numOk(a1.value, q.ans, q.tol || 0);
          if (r === null) { fb.innerHTML = '<p class="warn">Hãy nhập một số, ví dụ 12, −3,5 hoặc 2/3.</p>'; return; }
          finish(r, q.pi ? `${fm(q.ans, 4)} (tức ${fm(q.ans, 4)}π)` : fm(q.ans, 4));
        }
      };
      el.querySelector('#chk').onclick = check;
      [a1, a2].forEach((x) => x && x.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (done) fb.querySelector('#nx')?.click(); else check(); } }));
    }
  };
  draw();
}

// ---------- Các trang Lớp & Chuyên đề SGK ----------
function pageGrade(g) {
  const G = GRADES.find((x) => x.g === g) || GRADES[0];
  const legend = Object.values(MACH).map(([t, c]) => `<span class="tag" style="--c:${c}">${t}</span>`).join(' ');
  const list = G.list.map((c) => {
    const lv = getTopicLevel(c.id);
    return `<a class="ccard" href="#cd-${c.id}" style="--c:${MACH[c.m][1]}"><div class="cn">Chương ${c.n}</div><b>${c.t}</b><div class="muted">Bài ${c.b[0]}–${c.b[1]} · ${MACH[c.m][0]}</div><div class="ics"><span>${c.viz.some((v) => v[0] === '3d') ? '🧊 3D' : '✏️ Tương tác'}${lv ? ` · Cấp ${lv}/3` : ''}</span><span class="st">${starStr(stars(c.id))}</span></div></a>`;
  }).join('');
  return `${header('')}<main><div class="crumb"><a href="#home">Trang chủ</a> › Lớp ${G.g}</div><h1 style="color:${LOP_COLOR[G.g]}">Toán lớp ${G.g}</h1>
    <div class="tabs-g">${GRADES.map((x) => `<a href="#lop-${x.g}" class="${x.g === G.g ? 'on' : ''}">Lớp ${x.g}</a>`).join('')}</div><p>${legend} <a class="chip" href="#so-tay-${G.g}">📒 Sổ tay kiến thức lớp ${G.g}</a></p><div class="grid-cd">${list}</div></main>${footer()}`;
}

function pageTopic(id, tab) {
  const c = byId(id); if (!c) return pageHome();
  const i = ALL.indexOf(c), prev = ALL[i - 1], next = ALL[i + 1];
  const tabs = [['kt', '📖 Kiến thức từng bài'], ['mh', '🧊 Mô hình trực quan'], ['lt', '✍️ Luyện tập 3 cấp độ']];
  const lv = getTopicLevel(c.id);
  return `${header('')}<main><div class="crumb"><a href="#home">Trang chủ</a> › <a href="#lop-${c.g}">Lớp ${c.g}</a> › Chương ${c.n}</div>` + `
    <div class="thead" style="--c:${MACH[c.m][1]}"><div><span class="tag" style="--c:${MACH[c.m][1]}">${MACH[c.m][0]}</span>${lv ? `<span class="tag" style="--c:#2bb673">Đã qua Cấp ${lv}/3</span>` : ''}<h1>Chương ${c.n}. ${c.t}</h1><div class="muted">Toán ${c.g} · SGK Kết nối tri thức · Bài ${c.b[0]}–${c.b[1]}</div></div><div class="st big">${starStr(stars(c.id))}</div></div>
    <div class="tabs">${tabs.map(([k, t]) => `<a href="#cd-${id}-${k}" class="${tab === k ? 'on' : ''}">${t}</a>`).join('')}</div>
    <section id="pane"></section>
    <div class="pn">${prev ? `<a href="#cd-${prev.id}">‹ ${prev.g === c.g ? 'Chương ' + prev.n : 'Lớp ' + prev.g}</a>` : '<span></span>'}${next ? `<a href="#cd-${next.id}">${next.g === c.g ? 'Chương ' + next.n : 'Lớp ' + next.g} ›</a>` : ''}</div></main>${footer()}`;
}

// Master-Detail từng bài học trong thẻ Kiến thức: bấm Bài i bên trái -> hiện chi tiết & bài tập nhỏ bên phải
function paneKT(c, el) {
  let sel = 0; // -1: tóm tắt cả chương, 0..n-1: từng bài cụ thể (mặc định mở Bài đầu tiên)

  el.innerHTML = `<div class="kt-split">
    <aside class="card kt-list">
      <h3>📚 Danh sách bài học</h3>
      <p class="muted" style="margin-top:-4px">Chọn từng bài để xem chi tiết và làm bài tập nhỏ bên phải:</p>
      <div class="lesson-nav" id="lNav"></div>
      <hr style="border:0;border-top:1px solid #eef2f8;margin:10px 0">
      <button class="lesson-btn" id="sumBtn"><span>📋 Tổng hợp cả chương</span></button>
    </aside>
    <div id="ktDetail"></div>
  </div>`;

  const navBox = el.querySelector('#lNav');
  const detail = el.querySelector('#ktDetail');
  const sumBtn = el.querySelector('#sumBtn');

  function renderNav() {
    navBox.innerHTML = c.l.map((title, idx) => {
      const num = c.b[0] + idx;
      const done = isLessonDone(`${c.g}-${num}`);
      return `<button class="lesson-btn${sel === idx ? ' on' : ''}" data-idx="${idx}">
        <span><b>Bài ${num}.</b> ${title}</span>
        <span class="done-tick">${done ? '✔' : '›'}</span>
      </button>`;
    }).join('');
    sumBtn.classList.toggle('on', sel === -1);
    navBox.querySelectorAll('.lesson-btn').forEach((b) => {
      b.onclick = () => { sel = +b.dataset.idx; renderNav(); renderDetail(); };
    });
  }

  sumBtn.onclick = () => { sel = -1; renderNav(); renderDetail(); };

  function renderDetail() {
    if (sel === -1) {
      detail.innerHTML = `
        <div class="card"><h3>📋 Tổng hợp kiến thức Chương ${c.n}</h3><ul class="th">${c.th.map((x) => `<li>${x}</li>`).join('')}</ul></div>
        <div class="card ex"><h3>Ví dụ chung</h3><p>${c.ex[0]}</p><button class="btn ghost" id="showEx">Xem lời giải</button><div id="exSol" hidden class="sol">${c.ex[1]}</div></div>
        <div class="card tip"><h3>⚠️ Lưu ý – lỗi hay gặp cả chương</h3><p>${c.tip}</p></div>
        <div class="go"><a class="btn" href="#cd-${c.id}-mh">Xem mô hình →</a><a class="btn alt" href="#cd-${c.id}-lt">Luyện tập 3 cấp độ →</a></div>`;
      detail.querySelector('#showEx').onclick = (e) => { detail.querySelector('#exSol').hidden = false; e.target.remove(); };
      return;
    }

    const L = getLessonData(c, sel);
    const qs = L.mini.map((fn) => fn());
    const rightSet = new Set();

    detail.innerHTML = `
      <div class="card">
        <div class="qhead">
          <span class="tag" style="--c:${MACH[c.m][1]}">Bài ${L.num} / Toán ${c.g}</span>
          <span id="lStatus" class="${isLessonDone(L.key) ? 'ok' : 'muted'}">${isLessonDone(L.key) ? '✔ Đã hoàn thành bài tập nhỏ' : 'Chưa hoàn thành bài tập nhỏ'}</span>
        </div>
        <h2 style="margin:8px 0 10px">${L.title}</h2>
        <h3>📖 Kiến thức cần nhớ</h3>
        <ul class="th">${L.th.map((x) => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="card ex">
        <h3>📝 Ví dụ minh họa</h3>
        <p>${L.ex[0]}</p>
        <button class="btn ghost" id="showEx">Xem lời giải từng bước</button>
        <div id="exSol" hidden class="sol">${L.ex[1]}</div>
      </div>
      <div class="card tip">
        <h3>⚠️ Lỗi học sinh hay mắc phải ở phần bài tập bài này</h3>
        <p style="margin:0">${L.err}</p>
      </div>
      <div class="card">
        <div class="qhead" style="margin-bottom:8px">
          <h3 style="margin:0">✍️ Bài tập nhỏ — Luyện tập luôn</h3>
          <button class="chip" id="newMini">🔄 Đổi câu hỏi khác</button>
        </div>
        <div id="miniList">${qs.map((q, qi) => {
          const inp = q.type === 'mc'
            ? `<div class="mc">${q.choices.map((t, j) => `<button class="opt" data-qi="${qi}" data-j="${j}">${'ABCD'[j]}. ${t}</button>`).join('')}</div>`
            : q.type === 'pair'
              ? `<div class="ans"><label>x = <input class="m-a1" data-qi="${qi}" inputmode="decimal" autocomplete="off"></label><label>y = <input class="m-a2" data-qi="${qi}" inputmode="decimal" autocomplete="off"></label><button class="btn m-chk" data-qi="${qi}">Kiểm tra</button></div>`
              : `<div class="ans"><input class="m-a1" data-qi="${qi}" inputmode="decimal" autocomplete="off" placeholder="Nhập đáp số..."><button class="btn m-chk" data-qi="${qi}">Kiểm tra</button></div>`;
          return `<div class="mini-q" data-qi="${qi}"><div class="qtext"><b>Bài nhỏ ${qi + 1}:</b> ${q.q}</div>${inp}<div class="m-fb" data-qi="${qi}"></div></div>`;
        }).join('')}</div>
        <div id="miniDone" class="ok-box" style="padding:10px 14px;border-radius:12px;margin-top:10px" hidden>
          🎉 <b>Tuyệt vời!</b> Em đã làm đúng hết bài tập nhỏ của Bài ${L.num}. Kết quả đã được lưu vào Lịch sử học!
          ${sel + 1 < c.l.length ? `<div style="margin-top:8px"><button class="btn" id="nextLesson">Học tiếp Bài ${L.num + 1} →</button></div>` : `<div style="margin-top:8px"><a class="btn alt" href="#cd-${c.id}-lt">Chuyển sang Luyện tập 3 cấp độ →</a></div>`}
        </div>
      </div>
      <div class="go"><a class="btn" href="#cd-${c.id}-mh">🧊 Xem mô hình chương này</a><a class="btn alt" href="#cd-${c.id}-lt">✍️ Luyện tập 3 cấp độ →</a></div>`;

    detail.querySelector('#showEx').onclick = (e) => { detail.querySelector('#exSol').hidden = false; e.target.remove(); };
    detail.querySelector('#newMini').onclick = () => renderDetail();

    const onPassQuestion = (qi, ok, shown, solHtml) => {
      const fb = detail.querySelector(`.m-fb[data-qi="${qi}"]`);
      fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> ${ok ? '' : 'Đáp án: <b>' + shown + '</b>'}<div class="sol">${solHtml}</div></div>`;
      if (ok) rightSet.add(qi);
      else recordMiss(`m|${c.id}|${sel}|${qi}`, `Toán ${c.g} · Bài ${L.num}. ${L.title}`);
      if (rightSet.size === qs.length) {
        markLessonDone(L.key, `Toán ${c.g} · Bài ${L.num}. ${L.title}`);
        const stEl = detail.querySelector('#lStatus');
        if (stEl) { stEl.className = 'ok'; stEl.textContent = '✔ Đã hoàn thành bài tập nhỏ'; }
        detail.querySelector('#miniDone').hidden = false;
        renderNav();
        detail.querySelector('#nextLesson')?.addEventListener('click', () => { sel++; renderNav(); renderDetail(); });
      }
    };

    qs.forEach((q, qi) => {
      if (q.type === 'mc') {
        detail.querySelectorAll(`.opt[data-qi="${qi}"]`).forEach((b) => {
          b.onclick = () => {
            if (b.parentElement.dataset.done) return;
            b.parentElement.dataset.done = '1';
            const j = +b.dataset.j;
            b.classList.add(j === q.ans ? 'right' : 'wrong');
            detail.querySelectorAll(`.opt[data-qi="${qi}"]`)[q.ans].classList.add('right');
            onPassQuestion(qi, j === q.ans, q.choices[q.ans], q.sol);
          };
        });
      } else {
        const chkBtn = detail.querySelector(`.m-chk[data-qi="${qi}"]`);
        const a1 = detail.querySelector(`.m-a1[data-qi="${qi}"]`);
        const a2 = detail.querySelector(`.m-a2[data-qi="${qi}"]`);
        const runCheck = () => {
          if (q.type === 'pair') {
            const r1 = numOk(a1.value, q.ans[0]), r2 = numOk(a2.value, q.ans[1]);
            if (r1 === null || r2 === null) { detail.querySelector(`.m-fb[data-qi="${qi}"]`).innerHTML = '<p class="warn">Hãy nhập đủ x và y bằng số.</p>'; return; }
            onPassQuestion(qi, r1 && r2, `(${fm(q.ans[0])}; ${fm(q.ans[1])})`, q.sol);
          } else {
            const r = numOk(a1.value, q.ans, q.tol || 0);
            if (r === null) { detail.querySelector(`.m-fb[data-qi="${qi}"]`).innerHTML = '<p class="warn">Hãy nhập một số hợp lệ.</p>'; return; }
            onPassQuestion(qi, r, q.pi ? `${fm(q.ans, 4)} (tức ${fm(q.ans, 4)}π)` : fm(q.ans, 4), q.sol);
          }
        };
        chkBtn.onclick = runCheck;
        [a1, a2].forEach((inp) => inp && inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runCheck(); } }));
      }
    });
  }

  renderNav();
  renderDetail();
}

function paneMH(c, el, k = 0) {
  const v = c.viz[k] || c.viz[0];
  el.innerHTML = `${c.viz.length > 1 ? `<div class="chips vsel">${c.viz.map((x, j) => `<button class="chip${j === k ? ' on' : ''}" data-j="${j}">${x[0] === '3d' ? '🧊 ' + MODELS[x[1]].name : '✏️ ' + (x[2] || WIDGET_NAMES[x[1]])}</button>`).join('')}</div>` : ''}
    ${v[2] ? `<p class="cap">💡 ${v[2]}</p>` : ''}<div class="stage" id="stage"></div>`;
  free();
  const st = el.querySelector('#stage');
  live = v[0] === '3d' ? mount3D(st, v[1]) : mount2D(st, v[1], v[3] || {});
  el.querySelectorAll('.vsel .chip').forEach((b) => (b.onclick = () => paneMH(c, el, +b.dataset.j)));
}

// Luyện tập theo 3 cấp độ nâng dần từ dễ đến khó
function paneLT(c, el, initLv = null) {
  const conquered = getTopicLevel(c.id);
  let curLv = initLv || Math.min(3, conquered + 1);
  el.innerHTML = `<div class="lv-bar" id="lvBar"></div><div id="ltQuiz"></div>`;
  const lvBar = el.querySelector('#lvBar');
  const quizHost = el.querySelector('#ltQuiz');

  const drawLvBar = () => {
    const curConq = getTopicLevel(c.id);
    lvBar.innerHTML = LEVELS.map((L) => `
      <button class="lv-btn${curLv === L.lv ? ' on' : ''}" data-lv="${L.lv}" style="--c:${L.color}">
        <b>${L.name} ${curConq >= L.lv ? '✔' : ''}</b>
        <small>${L.badge} · ${L.desc}</small>
      </button>`).join('');
    lvBar.querySelectorAll('.lv-btn').forEach((b) => {
      b.onclick = () => { curLv = +b.dataset.lv; startLevel(); };
    });
  };

  const startLevel = () => {
    drawLvBar();
    const lvInfo = LEVELS.find((x) => x.lv === curLv);
    const gens = getGeneratorsByLevel(c, curLv);
    runQuiz(quizHost, gens, {
      refs: gens.map((_, k) => `t|${c.id}|${curLv}|${k}`),
      tipOf: () => c.tip || c.th[0],
      title: `Toán ${c.g} · Chương ${c.n} (${lvInfo.name})`,
      backHash: `#cd-${c.id}-kt`,
      backLabel: 'Ôn lại kiến thức từng bài',
      onFinish(s, score) {
        const old = stars(c.id);
        let msg = '';
        if (s > old) { store.set('best:' + c.id, s); syncCloudSnapshot(c.id); msg += '<p class="ok">Kỉ lục sao mới đã được lưu.</p>'; }
        if (score >= 7) {
          unlockTopicLevel(c.id, curLv);
          drawLvBar();
          msg += `<p class="ok">🏅 Đã chinh phục <b>${lvInfo.name}</b>!</p>`;
          if (curLv < 3) {
            setTimeout(() => {
              const goBox = quizHost.querySelector('.go');
              if (goBox) {
                const upBtn = document.createElement('button');
                upBtn.className = 'btn alt';
                upBtn.textContent = `🚀 Nâng lên Cấp ${curLv + 1} →`;
                upBtn.onclick = () => { curLv++; startLevel(); };
                goBox.prepend(upBtn);
              }
            }, 0);
          }
        } else {
          msg += '<p class="muted">Đạt từ 7/10 câu trở lên để ghi nhận vượt qua cấp độ này.</p>';
        }
        return msg;
      },
    });
  };
  startLevel();
}

// ---------- Mục tiêu 1: Lấy lại gốc ----------
function mountRootPage(g = 6) {
  const track = ROOT_TRACKS.find((x) => x.g === g) || ROOT_TRACKS[0];
  app.innerHTML = `${header('goc')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Lấy lại gốc</div>
    <h1>🎯 Lộ trình Lấy lại gốc Toán THCS</h1>
    <div class="tabs-g">${ROOT_TRACKS.map((t) => `<a href="#goc-${t.g}" class="${t.g === track.g ? 'on' : ''}">Lớp ${t.g}</a>`).join('')}</div>
    <div id="gocHost">
      <div class="card banner-cta">
        <div>
          <h3>🔎 Kiểm tra chẩn đoán lỗ hổng kiến thức Lớp ${track.g}</h3>
          <p class="muted" style="margin:0">Làm nhanh ${Math.min(10, GRADES.find((x) => x.g === track.g).list.length)} câu cốt lõi trải đều các chương để biết ngay em đang hổng ở chương nào.</p>
        </div>
        <button class="btn" id="startDiag">Bắt đầu chẩn đoán</button>
      </div>
      <p class="muted">${track.desc}</p>
      ${track.steps.map((st) => `
        <div class="card">
          <h3>${st.title}</h3>
          <p class="muted">${st.note}</p>
          ${st.ids.map((cid) => {
            const c = byId(cid);
            return `<div class="track-row">
              <div><b>Chương ${c.n}. ${c.t}</b> <span class="st">${starStr(stars(cid))}</span><div class="muted">${c.tip}</div></div>
              <div class="track-acts">
                <a class="chip on" href="#cd-${cid}-kt">📖 Từng bài & Lỗi sai</a>
                <a class="chip" href="#cd-${cid}-mh">🧊 Mô hình</a>
                <a class="chip play" href="#cd-${cid}-lt">✍️ Luyện 3 cấp</a>
              </div>
            </div>`;
          }).join('')}
        </div>`).join('')}
    </div>
  </main>${footer()}`;

  document.getElementById('startDiag').onclick = () => {
    const run = () => {
      free();
      live = mountExam(document.getElementById('gocHost'), {
        title: `Chẩn đoán kiến thức gốc Toán lớp ${track.g}`,
        subtitle: 'Làm xong để xem chương nào cần ôn lại trước',
        questions: buildDiagnosticQuestions(track.g),
        minutes: 0,
        mode: 'diag',
        onRestart: run,
        backHash: `#goc-${track.g}`,
        backLabel: 'Về lộ trình lấy gốc',
      });
    };
    run();
  };
}

// ---------- Mục tiêu 2: Luyện đề kiểm tra ----------
function mountExamCenter() {
  let g = currentUser()?.grade || 8, scope = 'all';
  const hist = store.get('exams', []);
  app.innerHTML = `${header('kt')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Đề kiểm tra</div>
    <h1>📝 Phòng Luyện đề kiểm tra</h1>
    <div id="exHost">
      <div class="card banner-cta" style="border-left-color:#2bb673">
        <div>
          <h3>🏛️ Kho 14 đề thi thật, thi thử, học kỳ & Chuyên/HSG sưu tầm</h3>
          <p class="muted" style="margin:0">Đề chính thức Hà Nội, TP.HCM, Đà Nẵng, Chuyên KHTN, PTNK, HSG tỉnh/TP và kiểm tra Toán 6–8 có gợi ý, lời giải chi tiết & chấm tự động.</p>
        </div>
        <a class="btn" style="background:#2bb673;box-shadow:0 3px 0 #1e8f57" href="#kho-de">Mở Kho đề thi →</a>
      </div>
      <div class="card">
        <h3>Thiết lập đề kiểm tra</h3>
        <div class="tabs-g" id="egGrade">${[6, 7, 8, 9].map((x) => `<button class="${x === g ? 'on' : ''}" data-g="${x}">Lớp ${x}</button>`).join('')}</div>
        <div class="chips" id="exScope">
          <button class="chip on" data-s="all">Cả năm học</button>
          <button class="chip" data-s="hk1">Học kỳ I</button>
          <button class="chip" data-s="hk2">Học kỳ II</button>
        </div>
        <div class="grid-cd" style="margin-top:12px">
          ${EXAM_PRESETS.map((p) => `<div class="card" style="margin:0;border:2px solid #e5eaf5">
            <h3>${p.name}</h3>
            <p class="muted">${p.desc}</p>
            <div class="fx">⏱ ${p.minutes} phút · ${p.count} câu · Thang điểm 10</div>
            <button class="btn" data-pk="${p.key}">Bắt đầu làm đề</button>
          </div>`).join('')}
        </div>
      </div>
      ${hist.length ? `<div class="card"><h3>Lịch sử làm đề gần đây</h3><table class="tb wide"><tr><th>Ngày</th><th>Bài kiểm tra</th><th>Điểm</th><th>Đúng</th></tr>${hist.slice(0, 8).map((h) => `<tr><td>${esc(h.at)}</td><td>${esc(h.title)}</td><td><b>${fm(h.score, 1)}</b></td><td>${h.correct}/${h.total}</td></tr>`).join('')}</table></div>` : ''}
    </div>
  </main>${footer()}`;

  const host = document.getElementById('exHost');
  app.querySelectorAll('#exGrades button').forEach((b) => {
    b.onclick = () => { g = +b.dataset.g; app.querySelectorAll('#exGrades button').forEach((x) => x.classList.toggle('on', x === b)); };
  });
  app.querySelectorAll('#exScope button').forEach((b) => {
    b.onclick = () => { scope = b.dataset.s; app.querySelectorAll('#exScope button').forEach((x) => x.classList.toggle('on', x === b)); };
  });
  app.querySelectorAll('[data-pk]').forEach((b) => {
    b.onclick = () => {
      const pr = EXAM_PRESETS.find((x) => x.key === b.dataset.pk);
      const scopeName = scope === 'hk1' ? 'Học kỳ I' : scope === 'hk2' ? 'Học kỳ II' : 'Cả năm';
      const launch = () => {
        free();
        live = mountExam(host, {
          title: `${pr.name} — Toán lớp ${g} (${scopeName})`,
          subtitle: 'Đề sinh ngẫu nhiên chuẩn SGK Kết nối tri thức',
          questions: buildExamQuestions(g, pr.key, scope),
          minutes: pr.minutes,
          onRestart: launch,
          backHash: '#kiem-tra',
          backLabel: 'Chọn đề khác',
        });
      };
      launch();
    };
  });
}

// ---------- Mục tiêu 3: Ôn thi vào lớp 10 ----------
function mountThi10Page() {
  app.innerHTML = `${header('t10')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Ôn thi vào lớp 10</div>
    <h1>🎓 Ôn thi tuyển sinh vào lớp 10 môn Toán</h1>
    <div id="t10Host">
      <div class="card banner-cta" style="border-left-color:#ff8c42">
        <div>
          <h3>Đề thi thử vào lớp 10 tổng hợp (16 câu · 90 phút)</h3>
          <p class="muted" style="margin:0">Phủ đủ 7 chuyên đề trọng tâm: Rút gọn căn, Hệ phương trình, Parabol & Viète, Lập phương trình, Lượng giác, Đường tròn và Hình khối 3D.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn alt" id="startT10">Làm đề thi thử vào 10</button>
          <a class="btn ghost" href="#kho-de-cat-thi-that">🏛️ Xem đề thi thật Hà Nội, TP.HCM, Đà Nẵng</a>
        </div>
      </div>
      <h2>7 Chuyên đề trọng tâm ôn thi vào 10</h2>
      <div class="grid-cd">
        ${THI10_TOPICS.map((tp, idx) => `<div class="card" style="margin:0;border-left:5px solid #ff8c42">
          <h3>${tp.title}</h3>
          <p class="muted">${tp.summary}</p>
          <div class="tip" style="padding:8px 10px;border-radius:10px;font-size:13px;margin:8px 0"><b>⚠️ Hay mất điểm:</b> ${tp.mistake}</div>
          <div class="track-acts">
            <button class="chip on" data-tp="${idx}">✍️ Luyện chuyên đề</button>
            <a class="chip" href="#cd-${tp.cid}-kt">📖 Xem bài lớp 9</a>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </main>${footer()}`;

  const host = document.getElementById('t10Host');
  document.getElementById('startT10').onclick = () => {
    const launch = () => {
      free();
      live = mountExam(host, {
        title: 'Đề thi thử vào lớp 10 môn Toán',
        subtitle: 'Cấu trúc tổng hợp 7 chuyên đề trọng tâm lớp 9',
        questions: buildThi10Exam(),
        minutes: 90,
        onRestart: launch,
        backHash: '#thi-10',
        backLabel: 'Về trang Ôn thi vào 10',
      });
    };
    launch();
  };
  host.querySelectorAll('[data-tp]').forEach((b) => {
    b.onclick = () => {
      const tp = THI10_TOPICS[+b.dataset.tp];
      host.innerHTML = `<div class="card"><h3>Luyện chuyên đề: ${tp.title}</h3><p class="muted">${tp.summary}</p><a class="chip" href="#thi-10" id="t10Back">‹ Quay lại danh sách chuyên đề</a></div><div id="t10Quiz"></div>`;
      host.querySelector('#t10Back').onclick = (e) => { e.preventDefault(); mountThi10Page(); };
      runQuiz(host.querySelector('#t10Quiz'), tp.gens, { title: `Thi vào 10: ${tp.title}`, backHash: '#thi-10', backLabel: 'Về Ôn thi vào 10' });
    };
  });
}

// ---------- Mục tiêu 4: Thi Học sinh giỏi & Nâng cao ----------
function mountHsgPage() {
  let activeKey = 'all';
  app.innerHTML = `${header('hsg')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Thi Học sinh giỏi</div>
    <h1>🏆 Bồi dưỡng Học sinh giỏi & Đấu trường Nâng cao</h1>
    <div id="hsgHost">
      <div class="card banner-cta" style="border-left-color:#9b6cff">
        <div>
          <h3>⚡ Đấu trường tốc độ HSG / Violympic (10 câu nâng cao)</h3>
          <p class="muted" style="margin:0">Tổng hợp các dạng chữ số tận cùng, đếm ước, cực trị Cauchy, phương trình nghiệm nguyên, tỉ số diện tích, Dirichlet…</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn" style="background:#9b6cff;box-shadow:0 3px 0 #7042d6" id="startArena">Vào Đấu trường (10 câu)</button>
          <a class="btn ghost" href="#kho-de-cat-chuyen-hsg">🏆 Kho đề Chuyên KHTN, PTNK & HSG</a>
        </div>
      </div>
      <div class="chips" id="hsgFilter">
        <button class="chip on" data-k="all">Tất cả chuyên đề</button>
        ${HSG_MODULES.map((m) => `<button class="chip" data-k="${m.key}">${m.title}</button>`).join('')}
      </div>
      <div id="hsgList"></div>
    </div>
  </main>${footer()}`;

  const listEl = document.getElementById('hsgList');
  const renderList = () => {
    const mods = activeKey === 'all' ? HSG_MODULES : HSG_MODULES.filter((m) => m.key === activeKey);
    listEl.innerHTML = `<div class="grid2">${mods.map((m) => `
      <div class="card hsg-card" style="--c:${m.color}">
        <span class="tag" style="--c:${m.color}">${m.badge}</span>
        <h3 style="margin-top:6px">${m.title}</h3>
        <p class="muted">${m.desc}</p>
        ${m.problems.map((pr, pi) => `<div class="hsg-prob">
          <div><span class="muted">[${pr.grade}]</span> <b>${pr.title}</b></div>
          <p style="margin:6px 0">${pr.q}</p>
          <div class="hsg-acts">
            ${pr.hints.map((_, hi) => `<button class="chip" data-h="${m.key}-${pi}-${hi}">💡 Gợi ý ${hi + 1}</button>`).join('')}
            <button class="chip play" data-s="${m.key}-${pi}">✅ Lời giải chi tiết</button>
          </div>
          ${pr.hints.map((h, hi) => `<div class="fx" id="hint-${m.key}-${pi}-${hi}" hidden><b>Gợi ý ${hi + 1}:</b> ${h}</div>`).join('')}
          <div class="sol" id="sol-${m.key}-${pi}" hidden>${pr.sol}</div>
        </div>`).join('')}
      </div>`).join('')}</div>`;
    listEl.querySelectorAll('[data-h]').forEach((b) => { b.onclick = () => { const t = document.getElementById('hint-' + b.dataset.h); if (t) t.hidden = !t.hidden; }; });
    listEl.querySelectorAll('[data-s]').forEach((b) => { b.onclick = () => { const t = document.getElementById('sol-' + b.dataset.s); if (t) t.hidden = !t.hidden; }; });
  };
  renderList();

  app.querySelectorAll('#hsgFilter button').forEach((b) => {
    b.onclick = () => {
      activeKey = b.dataset.k;
      app.querySelectorAll('#hsgFilter button').forEach((x) => x.classList.toggle('on', x === b));
      renderList();
    };
  });

  document.getElementById('startArena').onclick = () => {
    const host = document.getElementById('hsgHost');
    const launch = () => {
      free();
      live = mountExam(host, {
        title: 'Đấu trường tốc độ HSG / Toán nâng cao THCS',
        subtitle: '10 câu tư duy nâng cao có tính thời gian',
        questions: buildHsgArena(),
        minutes: 25,
        onRestart: launch,
        backHash: '#hsg',
        backLabel: 'Về mục Thi HSG',
      });
    };
    launch();
  };
}

// ---------- Kho đề thi thật, thi thử & Chuyên/HSG ----------
function mountRealExamsPage(initCat = 'all') {
  let activeCat = EXAM_CATS.some((x) => x.key === initCat) ? initCat : 'all';
  let activeGrade = 0;
  let search = '';

  const counts = {
    all: examCatalog.length,
    'thi-that': examCatalog.filter((e) => e.cat === 'thi-that').length,
    'thi-thu': examCatalog.filter((e) => e.cat === 'thi-thu').length,
    'chuyen-hsg': examCatalog.filter((e) => e.cat === 'chuyen-hsg').length,
    'cau-truc': examCatalog.filter((e) => e.cat === 'cau-truc').length,
  };

  app.innerHTML = `${header('kd')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Kho đề thi thật & Chuyên/HSG</div>
    <h1>🏛️ Kho đề thi thật, thi thử, học kỳ & Chuyên/HSG</h1>
    <p class="muted"><b>Mới:</b> ${counts['cau-truc']} đề luyện theo đúng cấu trúc đề thi các năm (vào 10 Hà Nội, Hải Phòng, TP.HCM, Nghệ An, Hà Tĩnh; cuối kì I lớp 6–9 theo CV 7991; HSG lớp 9) do đội giáo viên tự soạn, có lời giải và chấm tự động. Tuyển tập đề thi chính thức của các Sở GD&ĐT, đề tham khảo, đề kiểm tra học kỳ THCS (lớp 6–9) và đề thi Chuyên KHTN, PTNK, HSG cấp tỉnh/thành phố kèm gợi ý chiến thuật, lời giải chi tiết và phần trắc nghiệm/điền số chấm điểm tự động.</p>
    <div class="card">
      <div class="re-toolbar">
        <div class="chips" id="reCats">
          ${EXAM_CATS.map((c) => {
            const name = c.key === 'all' ? `Tất cả (${counts.all})` : `${c.label.replace(/\s*\(\d+\)$/, '')} (${counts[c.key] || 0})`;
            return `<button class="chip${c.key === activeCat ? ' on' : ''}" data-cat="${c.key}">${name}</button>`;
          }).join('')}
        </div>
        <input id="reSearch" class="re-search" placeholder="🔎 Tìm theo tỉnh, trường, năm hoặc dạng toán...">
      </div>
      <div class="chips small" id="reGrades">
        <button class="chip on" data-g="0">Tất cả lớp</button>
        ${[6, 7, 8, 9].map((g) => `<button class="chip" data-g="${g}">Lớp ${g}</button>`).join('')}
      </div>
    </div>
    <div id="reGrid" class="re-grid"></div>
  </main>${footer()}`;

  const grid = document.getElementById('reGrid');
  const drawGrid = () => {
    const kw = search.trim().toLowerCase();
    const list = examCatalog.filter((e) => {
      if (activeCat !== 'all' && e.cat !== activeCat) return false;
      if (activeGrade && +e.grade !== activeGrade) return false;
      if (kw) {
        const hay = `${e.title} ${e.source} ${e.year} ${(e.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    if (!list.length) {
      grid.innerHTML = `<div class="card center" style="grid-column:1/-1"><p class="muted">Không tìm thấy đề phù hợp với bộ lọc hiện tại.</p></div>`;
      return;
    }
    grid.innerHTML = list.map((e) => {
      const [catText, catColor] = CAT_LABEL[e.cat] || ['📝 Đề thi', '#4f8cff'];
      const done = isRealExamDone(e.id);
      return `<article class="card re-card" style="--c:${catColor}">
        <div class="re-top">
          <span class="tag" style="--c:${catColor}">${catText}</span>
          <span class="chip" style="padding:3px 9px;font-size:12px">Lớp ${e.grade} · ${e.year}</span>
          ${done ? '<span class="ok" style="font-size:13px;font-weight:700;margin-left:auto">✔ Đã giải</span>' : ''}
        </div>
        <h3 style="margin:6px 0 4px">${esc(e.title)}</h3>
        <div class="muted" style="font-size:13px">${esc(e.source)}</div>
        <div class="re-meta">⏱ ${e.minutes} phút · Thang ${e.score_scale} điểm · ${e.parts?.length || 0} phần · <b>${e.quiz?.length || 0} câu chấm tự động</b></div>
        <div class="re-tags">${(e.tags || []).map((t) => `<span class="re-tag">${esc(t)}</span>`).join('')}</div>
        <div class="re-acts">
          <a class="btn" href="#kho-de-${esc(e.id)}">📖 Xem đề & Lời giải</a>
          ${e.quiz?.length ? `<a class="btn ghost" href="#kho-de-${esc(e.id)}-quiz">✍️ Làm bài ngay</a>` : ''}
        </div>
      </article>`;
    }).join('');
  };
  drawGrid();

  app.querySelectorAll('#reCats button').forEach((b) => {
    b.onclick = () => {
      activeCat = b.dataset.cat;
      app.querySelectorAll('#reCats button').forEach((x) => x.classList.toggle('on', x === b));
      drawGrid();
    };
  });
  app.querySelectorAll('#reGrades button').forEach((b) => {
    b.onclick = () => {
      activeGrade = +b.dataset.g;
      app.querySelectorAll('#reGrades button').forEach((x) => x.classList.toggle('on', x === b));
      drawGrid();
    };
  });
  document.getElementById('reSearch').addEventListener('input', (ev) => {
    search = ev.target.value;
    drawGrid();
  });
}

function mountRealExamDetail(exam, autoStartQuiz = false) {
  const [catText, catColor] = CAT_LABEL[exam.cat] || ['📝 Đề thi', '#4f8cff'];
  const startInteractiveQuiz = (host) => {
    const launch = () => {
      free();
      live = mountExam(host, {
        title: `Kiểm tra nhanh: ${exam.title}`,
        subtitle: exam.model ? `${exam.fullQuiz ? 'Làm toàn bộ đề, chấm tự động theo thang 10' : 'Các ý tính toán của đề, chấm tự động'} · ${exam.source}` : `${exam.source} · Phần trắc nghiệm & điền đáp số rút trích từ đề thật`,
        questions: buildRealExamQuiz(exam),
        minutes: exam.fullQuiz ? exam.minutes : Math.max(15, Math.min(45, (exam.quiz?.length || 5) * 4)),
        onRestart: launch,
        backHash: `#kho-de-${exam.id}`,
        backLabel: 'Quay lại toàn văn đề thi',
      });
    };
    launch();
  };

  app.innerHTML = `${header('kd')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › <a href="#kho-de">Kho đề thi</a> › ${esc(exam.title)}</div>
    <div class="card thead" style="--c:${catColor}">
      <div>
        <span class="tag" style="--c:${catColor}">${catText}</span>
        <span class="tag" style="--c:${LOP_COLOR[exam.grade] || '#4f8cff'}">Toán lớp ${exam.grade}</span>
        <span class="muted">Năm ${exam.year} · ⏱ ${exam.minutes} phút · Thang ${exam.score_scale} điểm</span>
        <h1>${esc(exam.title)}</h1>
        <p class="muted" style="margin:0">${esc(exam.source)}</p>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        <button class="chip${isRealExamDone(exam.id) ? ' on' : ''}" id="markDoneBtn">${isRealExamDone(exam.id) ? '✔ Đã giải đề này' : '○ Đánh dấu đã giải'}</button>
        <button class="chip" id="printRealBtn">🖨️ In đề</button>
      </div>
    </div>
    <div id="reHost">
      ${exam.model ? `<div class="card mock-note"><b>📌 Đề luyện do đội giáo viên Học Toán 3D tự soạn</b>, không phải đề chính thức. Đề bám đúng cấu trúc, thời gian và mức độ của: <i>${esc(exam.model)}</i>.${exam.orig_id && examCatalog.some((x) => x.id === exam.orig_id) ? ` Xem đề thật cùng dạng trong kho: <a href="#kho-de-${esc(exam.orig_id)}">${esc(examCatalog.find((x) => x.id === exam.orig_id).title)}</a>.` : ''}</div>` : ''}
      <div class="card banner-cta" style="border-left-color:${catColor}">
        <div>
          <h3>✍️ Làm phần Trắc nghiệm & Điền đáp số tự động (${exam.quiz?.length || 0} câu)</h3>
          <p class="muted" style="margin:0">${exam.fullQuiz ? `Làm cả đề như thi thật (${exam.minutes} phút), chấm tự động, lưu vào lịch sử học.` : 'Các câu hỏi được trích từ các ý tính toán trong đề thi trên, chấm điểm tự động và lưu vào lịch sử học.'}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${exam.quiz?.length ? `<button class="btn alt" id="startRealQuiz">Làm ngay (${exam.quiz.length} câu)</button>` : ''}
          ${exam.source_url ? `<a class="btn ghost" href="${esc(exam.source_url)}" target="_blank" rel="noopener noreferrer">🔗 ${exam.model ? 'Thông tin đề gốc' : 'Nguồn đề gốc'}</a>` : ''}
        </div>
      </div>
      ${(exam.parts || []).map((p, idx) => `
        <section class="card re-part">
          <div class="qhead" style="margin-bottom:8px">
            <h3 style="margin:0;color:${catColor}">${esc(p.label)}</h3>
            <span class="chip" style="padding:3px 10px;font-size:13px">${esc(p.pts || '')}</span>
          </div>
          <div class="re-q">${p.q}</div>
          <div class="hsg-acts" style="margin-top:10px">
            ${(p.hints || []).map((_, hi) => `<button class="chip" data-rh="${idx}-${hi}">💡 Gợi ý ${hi + 1}</button>`).join('')}
            <button class="chip play" data-rs="${idx}">✅ Xem lời giải chi tiết</button>
          </div>
          ${(p.hints || []).map((h, hi) => `<div class="fx" id="rhint-${idx}-${hi}" hidden><b>Gợi ý ${hi + 1}:</b> ${h}</div>`).join('')}
          <div class="sol" id="rsol-${idx}" hidden>${p.sol}</div>
        </section>
      `).join('')}
      <p class="pn"><a class="btn ghost" href="#kho-de">‹ Quay lại Kho đề thi</a><span></span></p>
    </div>
  </main>${footer()}`;

  const reHost = document.getElementById('reHost');
  if (autoStartQuiz && exam.quiz?.length) {
    startInteractiveQuiz(reHost);
    return;
  }
  document.getElementById('printRealBtn').onclick = () => window.print();
  document.getElementById('markDoneBtn').onclick = (ev) => {
    markRealExamDone(exam.id, exam.title);
    ev.target.classList.add('on');
    ev.target.textContent = '✔ Đã giải đề này';
  };
  document.getElementById('startRealQuiz')?.addEventListener('click', () => startInteractiveQuiz(reHost));
  reHost.querySelectorAll('[data-rh]').forEach((b) => {
    b.onclick = () => { const el = document.getElementById('rhint-' + b.dataset.rh); if (el) el.hidden = !el.hidden; };
  });
  reHost.querySelectorAll('[data-rs]').forEach((b) => {
    b.onclick = () => { const el = document.getElementById('rsol-' + b.dataset.rs); if (el) el.hidden = !el.hidden; };
  });
}

// ---------- Phòng 3D & Đồ thị ----------
// ---------- Ôn tập thông minh: ôn ngắt quãng + luyện trộn ----------
function todayCard() {
  const due = dueRefs().length;
  return `<div class="card banner-cta today-card">
    <div><h3 style="margin:0 0 4px">📅 Hôm nay ${due ? `cần ôn <b>${due}</b> câu` : 'chưa có câu nào đến hạn ôn'}</h3>
    <p class="muted" style="margin:0">${due ? 'Câu em từng làm sai sẽ quay lại sau 1, 3, 7, 14, 30 ngày với số liệu mới. Ôn đúng lúc sắp quên giúp nhớ lâu hơn học dồn.' : 'Làm sai câu nào, câu đó tự vào hộp ôn. Trong lúc chờ, thử Luyện trộn hoặc làm Thám tử lỗi sai.'}</p></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="#on-tap">${due ? 'Ôn ngay' : 'Luyện trộn'}</a><a class="btn alt" href="#tham-tu">🕵️ Thám tử lỗi sai</a><a class="btn ghost" href="#so-tay">📒 Sổ tay kiến thức</a><a class="btn ghost" href="#kho-de-cat-cau-truc">🧩 Đề luyện các năm</a></div></div>`;
}

function mountReviewPage() {
  const u = currentUser();
  let g = u?.grade || 8;
  const draw = () => {
    const due = dueRefs();
    const list = deckList();
    const fmtD = (t) => new Date(t).toLocaleDateString('vi-VN');
    const errS = getErrStats(); const errTot = Object.values(errS).reduce((a, b) => a + b, 0);
    app.innerHTML = `${header('ot')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Ôn tập</div>
    <h1>📅 Ôn tập thông minh</h1>
    <div class="grid2">
      <div class="card"><h3>🔁 Ôn ngắt quãng</h3>
        <p>Câu em làm sai được cất vào <b>hộp ôn</b>. Đến hạn, câu quay lại với số liệu mới. Đúng thì lần sau ôn cách xa hơn (1 → 3 → 7 → 14 → 30 ngày); sai thì quay về từ đầu. Đúng ở mức 30 ngày là câu "tốt nghiệp".</p>
        <p><b>Hôm nay đến hạn: ${due.length} câu</b> · Đang trong hộp: ${list.length} câu</p>
        ${due.length ? `<button class="btn" id="startRv">Ôn ${Math.min(due.length, 10)} câu đến hạn</button>` : '<p class="muted">Chưa có câu đến hạn. Giỏi lắm!</p>'}
      </div>
      <div class="card"><h3>🔀 Luyện trộn nhiều chương</h3>
        <p>Trộn câu của các chương em đã học. Em phải tự nhận ra bài thuộc dạng nào, giống lúc làm bài kiểm tra thật.</p>
        <div class="tabs-g" id="mixG">${[6, 7, 8, 9].map((x) => `<a href="javascript:void 0" data-g="${x}" class="${x === g ? 'on' : ''}">Lớp ${x}</a>`).join('')}</div>
        <button class="btn alt" id="startMix">Luyện trộn 10 câu Lớp ${g}</button>
      </div>
    </div>
    <div id="rvHost"></div>
    ${list.length ? `<div class="card"><h3>Lịch ôn sắp tới</h3><table class="tb wide"><tr><th>Bài</th><th>Chương</th><th>Mức</th><th>Ngày ôn</th></tr>${list.slice(0, 40).map((x) => `<tr><td>${esc(x.title || '')}</td><td>Lớp ${x.topic.g} · Ch. ${x.topic.n}. ${esc(x.topic.t)}</td><td>${x.box}/${BOX_DAYS.length - 1}</td><td>${fmtD(x.due)}</td></tr>`).join('')}</table></div>` : ''}
    ${errTot ? `<div class="card"><h3>Em hay sai vì đâu? (em tự ghi nhận)</h3>${ERR_TYPES.filter(([t]) => errS[t]).map(([t, l]) => `<div class="err-row"><span>${l}</span><div class="bar"><i style="width:${(errS[t] / errTot) * 100}%"></i></div><b>${errS[t]}</b></div>`).join('')}<p class="muted">Lỗi nào nhiều nhất thì lần sau làm bài hãy kiểm tra kĩ bước đó.</p></div>` : ''}
  </main>${footer()}`;
    const host = document.getElementById('rvHost');
    document.getElementById('startRv')?.addEventListener('click', () => {
      const refs = dueRefs().slice(0, 10);
      const gens = refs.map((r) => resolveRef(r));
      runQuiz(host, gens, { refs, sequential: true, review: true, showTopic: true, title: 'Ôn tập ngắt quãng', backHash: '#on-tap', backLabel: 'Về trang Ôn tập', again: () => draw() });
      host.scrollIntoView({ behavior: 'smooth' });
    });
    document.querySelectorAll('#mixG a').forEach((a) => (a.onclick = () => { g = +a.dataset.g; draw(); }));
    document.getElementById('startMix').onclick = () => {
      const { refs, fallback, topics } = mixedRefs(g, 10);
      host.innerHTML = fallback ? `<p class="warn">Em chưa học chương nào của Lớp ${g} trên app, nên câu được trộn từ cả ${topics.length} chương.</p>` : '';
      const box = document.createElement('div'); host.appendChild(box);
      runQuiz(box, refs.map((r) => resolveRef(r)), { refs, sequential: true, showTopic: true, title: `Luyện trộn Lớp ${g}`, backHash: '#on-tap', backLabel: 'Về trang Ôn tập', again: () => document.getElementById('startMix').click() });
      host.scrollIntoView({ behavior: 'smooth' });
    };
  };
  draw();
}

// ---------- Thám tử lỗi sai ----------
function mountDetectivePage(g0) {
  let g = g0 || currentUser()?.grade || 8;
  const solved = () => store.get('detective', {});
  const draw = () => {
    const S = solved();
    const items = DETECTIVE.filter((d) => d.g === g);
    app.innerHTML = `${header('ot')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › <a href="#on-tap">Ôn tập</a> › Thám tử lỗi sai</div>
    <h1>🕵️ Thám tử lỗi sai</h1>
    <p>Mỗi bài là lời giải của một bạn. Phần lớn có <b>đúng một bước sai</b>, vài bài đúng hoàn toàn. Em hãy: (1) bấm vào bước sai đầu tiên, hoặc chọn "Lời giải đúng"; (2) chọn lí do vì sao sai; (3) xem cách sửa. Nên học xong bài trong sách rồi mới làm thám tử.</p>
    <div class="tabs-g">${[6, 7, 8, 9].map((x) => `<a href="#tham-tu-${x}" class="${x === g ? 'on' : ''}">Lớp ${x} (${DETECTIVE.filter((d) => d.g === x && S[d.id]).length}/${DETECTIVE.filter((d) => d.g === x).length})</a>`).join('')}</div>
    ${items.map((d) => {
      const c = byId(d.cid);
      return `<div class="card det" data-id="${d.id}">
        <div class="qhead"><span class="tag" style="--c:${MACH[c.m][1]}">Ch. ${c.n}. ${c.t}</span><span class="${S[d.id] ? 'ok' : 'muted'}">${S[d.id] ? '✔ Đã phá án' : 'Chưa giải'}</span></div>
        <div class="qtext"><b>Đề:</b> ${d.q}</div>
        <p class="muted" style="margin:4px 0">Lời giải của bạn ${d.who}:</p>
        <div class="det-steps">${d.steps.map((st, j) => `<button class="det-step" data-j="${j}"><span class="det-n">Bước ${j + 1}</span> ${st}</button>`).join('')}
          <button class="det-step det-ok" data-j="-1">✔ Lời giải đúng, không có bước sai</button></div>
        <div class="det-fb"></div></div>`;
    }).join('')}
  </main>${footer()}`;
    app.querySelectorAll('.det').forEach((card) => {
      const d = DETECTIVE.find((x) => x.id === card.dataset.id);
      const fb = card.querySelector('.det-fb');
      let tries = 0, locked = false;
      const reveal = (won) => {
        locked = true;
        card.querySelectorAll('.det-step').forEach((b) => { b.disabled = true; if (+b.dataset.j === d.wrong) b.classList.add(d.wrong < 0 ? 'right' : 'wrong'); });
        if (d.wrong < 0) {
          fb.innerHTML = `<div class="fb ${won ? 'ok' : 'no'}"><b>${won ? '✔ Chuẩn!' : 'Lời giải này đúng hoàn toàn.'}</b> ${d.why}<div class="sol">Kết quả: ${d.fix}</div></div>`;
          if (won) { const S2 = solved(); S2[d.id] = 1; store.set('detective', S2); }
          return;
        }
        // Bước 2: chọn lí do (lí do đúng + 2 lí do của bài khác cùng lớp)
        const others = DETECTIVE.filter((x) => x.g === d.g && x.id !== d.id && x.wrong >= 0).sort(() => Math.random() - 0.5).slice(0, 2).map((x) => x.why);
        const opts = [d.why, ...others].map((t, i) => [t, i === 0]).sort(() => Math.random() - 0.5);
        fb.innerHTML = `<div class="fb ${won ? 'ok' : 'no'}"><b>${won ? `✔ Đúng rồi, bước ${d.wrong + 1} sai!` : `Bước sai là bước ${d.wrong + 1}.`}</b> Vì sao bước đó sai?<div class="mc det-why">${opts.map(([t, ok], i) => `<button class="opt" data-ok="${ok ? 1 : 0}">${'ABC'[i]}. ${t}</button>`).join('')}</div><div class="det-fix"></div></div>`;
        fb.querySelectorAll('.det-why .opt').forEach((b) => (b.onclick = () => {
          if (fb.dataset.done) return; fb.dataset.done = 1;
          const ok = b.dataset.ok === '1';
          b.classList.add(ok ? 'right' : 'wrong');
          fb.querySelector('.det-why .opt[data-ok="1"]').classList.add('right');
          fb.querySelector('.det-fix').innerHTML = `<div class="sol"><b>${ok ? 'Giải thích chuẩn!' : 'Lí do đúng ở phương án được tô xanh.'}</b><br>Sửa lại: ${d.fix}</div><p class="muted">Tự kiểm tra: em có hay mắc lỗi này không? Lần sau làm bài, dò lại đúng bước này.</p>`;
          if (won && ok) { const S2 = solved(); S2[d.id] = 1; store.set('detective', S2); logStudy('quiz', 'Thám tử lỗi sai', `Phá án ${d.id}: ${d.q.replace(/<[^>]+>/g, '')}`.slice(0, 120), '✔'); }
        }));
      };
      card.querySelectorAll('.det-step').forEach((b) => (b.onclick = () => {
        if (locked) return;
        const j = +b.dataset.j;
        if (j === d.wrong) { b.classList.add(d.wrong < 0 ? 'right' : 'wrong'); reveal(true); return; }
        tries++;
        b.classList.add('checked'); b.disabled = true;
        if (tries >= 2) { reveal(false); return; }
        fb.innerHTML = `<p class="warn">${j < 0 ? 'Chưa đúng: lời giải này có một bước sai. Dò lại từng bước nhé.' : `Bước ${j + 1} không sai. Thử dò kĩ các bước khác (còn 1 lượt).`}</p>`;
      }));
    });
  };
  draw();
}

// ---------- Sổ tay kiến thức (in được) ----------
function mountHandbook(g0) {
  const g = g0 || currentUser()?.grade || 8;
  const G = GRADES.find((x) => x.g === g) || GRADES[0];
  app.innerHTML = `${header('')}<main>
    <div class="crumb no-print"><a href="#home">Trang chủ</a> › Sổ tay kiến thức</div>
    <h1>📒 Sổ tay kiến thức Toán ${G.g}</h1>
    <div class="tabs-g no-print">${GRADES.map((x) => `<a href="#so-tay-${x.g}" class="${x.g === G.g ? 'on' : ''}">Lớp ${x.g}</a>`).join('')}</div>
    <p class="no-print muted">Toàn bộ kiến thức cần nhớ của ${G.list.length} chương, ${G.list.reduce((a, c) => a + c.l.length, 0)} bài theo SGK Kết nối tri thức, kèm lỗi hay gặp. <button class="btn ghost" id="hbPrint">🖨️ In sổ tay</button></p>
    ${G.list.map((c) => `<section class="card hb-ch"><h2 style="color:${MACH[c.m][1]}">Chương ${c.n}. ${c.t}</h2>
      ${c.l.map((t, i) => { const L = getLessonData(c, i); return `<div class="hb-l"><h3>Bài ${L.num}. ${t}</h3><ul class="th">${L.th.map((x) => `<li>${x}</li>`).join('')}</ul><p class="hb-err">${L.err}</p></div>`; }).join('')}
      <p class="no-print"><a class="chip" href="#cd-${c.id}-lt">✍️ Luyện chương này</a> <a class="chip" href="#cd-${c.id}-mh">🧊 Mô hình</a></p></section>`).join('')}
  </main>${footer()}`;
  document.getElementById('hbPrint').onclick = () => window.print();
}

function page3D(id) {
  const grades = [...new Set(Object.values(MODELS).map((M) => M.grade))].sort((a, b) => a - b);
  if (!id) return `${header('3d')}<main><div class="crumb"><a href="#home">Trang chủ</a> › Phòng 3D & Đồ thị</div><h1>🧊 Phòng mô hình 3D & Công cụ đồ thị</h1>
    <div class="card banner-cta">
      <div><h3>📐 Phòng Vẽ Đồ Thị tự do (kiểu Desmos mini)</h3><p class="muted" style="margin:0">Nhập đến 4 hàm số y = f(x) cùng lúc, chỉnh thanh trượt tham số a, b, c và kéo điểm thăm dò toạ độ.</p></div>
      <a class="btn" href="#do-thi">Mở Phòng Vẽ Đồ Thị →</a>
    </div>
    <p>Kéo chuột (hoặc vuốt) để xoay, cuộn để phóng to. Mỗi mô hình có thanh trượt đổi kích thước, trải hình khai triển và công thức tính trực tiếp.</p>
    ${grades.map((g) => `<h2>Lớp ${g}</h2><div class="grid-models">${Object.entries(MODELS).filter(([, M]) => M.grade === g).map(([k, M]) => modelCard(k, M)).join('')}</div>`).join('')}</main>${footer()}`;
  const M = MODELS[id], cid = MODEL_OF[id], c = cid && byId(cid);
  return `${header('3d')}<main><div class="crumb"><a href="#home">Trang chủ</a> › <a href="#3d">Phòng 3D</a> › ${M.name}</div><div class="stage" id="stage"></div>${c ? `<p class="center"><a class="btn ghost" href="#cd-${c.id}">Học chuyên đề: Lớp ${c.g} – Chương ${c.n}. ${c.t}</a> <a class="btn alt" href="#cd-${c.id}-lt">Luyện tập</a></p>` : ''}</main>${footer()}`;
}

function pageDesmos() {
  return `${header('3d')}<main><div class="crumb"><a href="#home">Trang chủ</a> › <a href="#3d">Phòng 3D & Đồ thị</a> › Vẽ đồ thị tự do</div><div class="stage" id="stage"></div></main>${footer()}`;
}

// ---------- Tiến độ & Nhật ký Lịch sử học ----------
function mountProgressPage() {
  const u = currentUser();
  const doneMap = store.get('done_lessons', {});
  const doneCount = Object.values(doneMap).filter(Boolean).length;
  const totalLessons = Object.keys(LESSONS).length;
  const tot = ALL.reduce((a, c) => a + stars(c.id), 0);
  const hist = store.get('exams', []);
  const logs = getStudyLogs();
  const realDoneCount = Object.values(store.get('real_done', {})).filter(Boolean).length;
  const cs = getCloudStatus();
  let filter = 'all';

  const rows = GRADES.map(({ g, list }) => `<div class="card"><h3 style="color:${LOP_COLOR[g]}">Lớp ${g} · ${gradeProgress(g)[0]}/${list.length * 3} ★</h3><table class="tb wide">${list.map((c) => `<tr><td>Chương ${c.n}</td><td><a href="#cd-${c.id}">${c.t}</a></td><td>${getTopicLevel(c.id) ? `Cấp ${getTopicLevel(c.id)}/3` : '—'}</td><td class="st">${starStr(stars(c.id))}</td></tr>`).join('')}</table></div>`).join('');

  app.innerHTML = `${header('td')}<main>
    <div class="card banner-cta">
      <div>
        <h1 style="margin:0 0 4px">Tiến độ & Lịch sử học của ${esc(u?.name || 'Học sinh')}</h1>
        <p class="muted" style="margin:0">Lớp ${u?.grade || 8} · Tổng sao: <b>${tot}/${ALL.length * 3} ★</b> · Bài đã học: <b>${doneCount}/${totalLessons}</b> · Đề kho đã giải: <b>${realDoneCount}/${examCatalog.length}</b> · Câu đúng: <b>${store.get('solved', 0)}</b> · Hộp ôn: <b>${deckList().length}</b> câu (<a href="#on-tap">ôn ngay</a>) · Thám tử: <b>${Object.keys(store.get('detective', {})).length}/${DETECTIVE.length}</b> vụ</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${!u?.isGuest ? `<button class="btn" id="syncNow">☁️ Đồng bộ Cloud ngay</button>` : ''}
        <a class="btn ghost" href="#tai-khoan">🔄 Đổi tài khoản / Đăng xuất</a>
      </div>
    </div>
    ${!u?.isGuest ? `<div class="card" style="padding:12px 16px"><span class="cloud-pill ${cs.status}">${esc(cs.msg)}</span> <span class="muted" id="syncInfo" style="margin-left:8px">Mã hồ sơ đồng bộ: <code>${esc(u?.id || '')}</code> (dùng tên & PIN để đăng nhập trên thiết bị khác)</span></div>` : ''}
    <div class="card">
      <div class="qhead">
        <h3 style="margin:0">🕒 Nhật ký lịch sử học tập gần đây</h3>
        <div class="chips small" id="logFilter">
          <button class="chip on" data-f="all">Tất cả (${logs.length})</button>
          <button class="chip" data-f="lesson">Bài học</button>
          <button class="chip" data-f="quiz">Luyện tập</button>
          <button class="chip" data-f="exam">Bài thi</button>
        </div>
      </div>
      <div id="logList"></div>
    </div>
    ${hist.length ? `<div class="card"><h3>Bảng điểm đề kiểm tra & thi thử</h3><table class="tb wide"><tr><th>Ngày</th><th>Đề thi</th><th>Điểm</th><th>Đúng</th></tr>${hist.map((h) => `<tr><td>${esc(h.at)}</td><td>${esc(h.title)}</td><td><b>${fm(h.score, 1)}/10</b></td><td>${h.correct}/${h.total}</td></tr>`).join('')}</table></div>` : ''}
    ${rows}
    <p class="center"><button class="btn ghost" id="rs">Xoá tiến độ tài khoản này</button></p>
  </main>${footer()}`;

  const logBox = document.getElementById('logList');
  const drawLogs = () => {
    const sub = filter === 'all' ? logs : logs.filter((x) => x.type === filter);
    if (!sub.length) { logBox.innerHTML = '<p class="muted">Chưa có hoạt động nào trong mục này. Hãy mở một bài học hoặc làm đề kiểm tra!</p>'; return; }
    const badge = { lesson: '📖 Bài học', quiz: '✍️ Luyện tập', exam: '📝 Đề thi', account: '🎒 Hồ sơ' };
    logBox.innerHTML = sub.slice(0, 30).map((x) => `<div class="log-row">
      <div><span class="chip" style="padding:3px 9px;font-size:12px">${badge[x.type] || x.type}</span> <b>${esc(x.title)}</b><div class="muted">${esc(x.detail)}</div></div>
      <div style="text-align:right"><b>${esc(x.score)}</b><div class="muted">${esc(x.time)}</div></div>
    </div>`).join('');
  };
  drawLogs();

  document.querySelectorAll('#logFilter button').forEach((b) => {
    b.onclick = () => { filter = b.dataset.f; document.querySelectorAll('#logFilter button').forEach((x) => x.classList.toggle('on', x === b)); drawLogs(); };
  });

  const rs = document.getElementById('rs');
  document.getElementById('syncNow')?.addEventListener('click', async (ev) => {
    const btn = ev.target;
    btn.disabled = true;
    btn.textContent = '🔄 Đang đồng bộ...';
    syncCloudSnapshot();
    const ok = await pullCloudAccount(u?.id);
    btn.textContent = ok ? '✔ Đã đồng bộ xong' : '⚠ Thử lại sau';
    setTimeout(() => route(), 400);
  });
  rs.onclick = () => {
    if (!rs.dataset.ok) { rs.dataset.ok = 1; rs.textContent = 'Bấm lần nữa để xoá hết dữ liệu học sinh này'; rs.classList.add('alt'); return; }
    ALL.forEach((c) => { store.set('best:' + c.id, 0); store.set('lvl:' + c.id, 0); });
    store.set('solved', 0);
    store.set('exams', []);
    store.set('done_lessons', {});
    store.set('real_done', {});
    store.set('study_log', []);
    store.set('review_deck', {});
    store.set('err_stats', {});
    store.set('detective', {});
    route();
  };
}

// ---------- Điều hướng ----------
function route() {
  free();
  const h = decodeURIComponent(location.hash.replace(/^#/, ''));
  if (h === 'tai-khoan') {
    logoutUser();
    renderAuthScreen(app, () => { location.hash = '#home'; route(); });
    return;
  }
  if (!currentUser()) {
    renderAuthScreen(app, () => route());
    return;
  }
  let m;
  window.scrollTo(0, 0);
  if ((m = h.match(/^lop-(\d)$/))) app.innerHTML = pageGrade(+m[1]);
  else if ((m = h.match(/^cd-(\d-\d+)(?:-(kt|mh|lt))?$/))) { const tab = m[2] || 'kt', c = byId(m[1]); app.innerHTML = pageTopic(m[1], tab); const pane = document.getElementById('pane'); if (c && pane) (tab === 'mh' ? paneMH : tab === 'lt' ? paneLT : paneKT)(c, pane); }
  else if ((m = h.match(/^goc(?:-(\d))?$/))) mountRootPage(+(m[1] || currentUser()?.grade || 6));
  else if (h === 'kiem-tra') mountExamCenter();
  else if (h === 'kho-de') mountRealExamsPage('all');
  else if ((m = h.match(/^kho-de-cat-(.+)$/))) mountRealExamsPage(m[1]);
  else if ((m = h.match(/^kho-de-(.+)-quiz$/))) { const ex = examCatalog.find((x) => x.id === m[1]) || getRealExamById(m[1]); if (ex) mountRealExamDetail(ex, true); else mountRealExamsPage('all'); }
  else if ((m = h.match(/^kho-de-(.+)$/))) { const ex = examCatalog.find((x) => x.id === m[1]) || getRealExamById(m[1]); if (ex) mountRealExamDetail(ex, false); else mountRealExamsPage('all'); }
  else if (h === 'thi-10') mountThi10Page();
  else if (h === 'hsg') mountHsgPage();
  else if (h === 'do-thi') { app.innerHTML = pageDesmos(); live = mountDesmos(document.getElementById('stage')); }
  else if ((m = h.match(/^3d(?:-(.+))?$/))) { const id = m[1]; app.innerHTML = page3D(id && MODELS[id] ? id : ''); if (id && MODELS[id]) live = mount3D(document.getElementById('stage'), id); }
  else if (h === 'tien-do') mountProgressPage();
  else if (h === 'on-tap') mountReviewPage();
  else if ((m = h.match(/^so-tay(?:-(\d))?$/))) mountHandbook(m[1] ? +m[1] : 0);
  else if ((m = h.match(/^tham-tu(?:-(\d))?$/))) mountDetectivePage(m[1] ? +m[1] : 0);
  else if (h === 'giao-vien') mountTeacherPage(app, header('gv'), footer());
  else {
    app.innerHTML = pageHome();
    const art = document.getElementById('heroArt');
    if (art) { art.classList.add('mini'); live = mount3D(art, 'lap-phuong-tong'); if (live.st) { live.st.spin = true; const x = live.animIn.x; x.value = 0.35; x.dispatchEvent(new Event('input')); } }
  }
  document.title = 'Học Toán 3D – Toán THCS lớp 6–9';
}

onCloudStatus((cs) => {
  const b = document.getElementById('cloudBadge');
  if (!b) return;
  b.className = `cloud-pill ${cs.status}`;
  b.title = cs.msg;
  b.textContent = cs.status === 'ok' ? '☁️ Cloud' : cs.status === 'syncing' ? '🔄 Sync' : cs.status === 'offline' ? '📴 Offline' : '☁️ …';
});

// Khởi động kiểm tra Cloud & cập nhật kho đề (cache localStorage 12 giờ) không chặn giao diện
(async () => {
  const cached = store.rawGet('cloud_exams', null);
  const cachedTs = Number(store.rawGet('cloud_exams_ts', 0) || 0);
  if (Array.isArray(cached) && cached.length) {
    const byIdEx = new Map(BASE_EXAMS.map((e) => [e.id, e]));
    cached.forEach((e) => byIdEx.set(e.id, e));
    examCatalog = [...byIdEx.values()];
  }
  await pingCloud();
  if (!Array.isArray(cached) || !cached.length || Date.now() - cachedTs > CLOUD_EXAMS_TTL_MS) {
    const cloudExams = await fetchCloudExams();
    if (Array.isArray(cloudExams) && cloudExams.length) {
      store.rawSet('cloud_exams', cloudExams);
      store.rawSet('cloud_exams_ts', Date.now());
      const byIdEx = new Map(BASE_EXAMS.map((e) => [e.id, e]));
      cloudExams.forEach((e) => byIdEx.set(e.id, e));
      examCatalog = [...byIdEx.values()];
    }
  }
  const u = currentUser();
  if (u && !u.isGuest) {
    pullCloudAccount(u.id).then((ok) => {
      if (ok && location.hash === '#tien-do') route();
    });
  }
})();

window.addEventListener('hashchange', route);
route();