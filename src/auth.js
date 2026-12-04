// Quản lý tài khoản học sinh, đăng nhập, đồng bộ Cloud Supabase và nhật ký lịch sử học tập
import { store, getActiveUid, setActiveUid, esc } from './util.js';
import { ALL } from './content.js';
import {
  upsertCloudStudent,
  findCloudStudents,
  pushCloudLog,
  pushCloudTopicMeta,
  fetchCloudAccountData,
} from './db.js';

export const getAccounts = () => store.rawGet('accounts', []);
const saveAccounts = (list) => store.rawSet('accounts', list);

export function currentUser() {
  const uid = getActiveUid();
  if (!uid) return null;
  if (uid === 'guest') return { id: 'guest', name: 'Học thử (Khách)', grade: 8, isGuest: true };
  return getAccounts().find((a) => a.id === uid) || null;
}

// Gom snapshot tiến độ của học sinh hiện tại để đồng bộ lên Supabase
export function collectSnapshot() {
  const best = {};
  const lvls = {};
  ALL.forEach((c) => {
    const b = store.get('best:' + c.id, 0);
    const l = store.get('lvl:' + c.id, 0);
    if (b) best[c.id] = b;
    if (l) lvls[c.id] = l;
  });
  return {
    solved: store.get('solved', 0),
    best,
    lvls,
    done_lessons: store.get('done_lessons', {}),
    real_done: store.get('real_done', {}),
    exams: store.get('exams', []),
    review_deck: store.get('review_deck', {}),
    err_stats: store.get('err_stats', {}),
    detective: store.get('detective', {}),
  };
}

export function syncCloudSnapshot(cid = '') {
  const u = currentUser();
  if (!u || u.isGuest) return;
  const meta = collectSnapshot();
  const topicRow = cid
    ? {
        topic_id: cid,
        unlocked_level: store.get('lvl:' + cid, 0),
        done_lessons: { stars: store.get('best:' + cid, 0), lessons: meta.done_lessons },
      }
    : null;
  pushCloudTopicMeta(u.id, meta, topicRow);
}

// Hợp nhất dữ liệu từ Supabase về localStorage (không làm mất tiến độ local mới hơn)
export async function pullCloudAccount(uid) {
  if (!uid || uid === 'guest') return false;
  const data = await fetchCloudAccountData(uid);
  if (!data) return false;
  const curActive = getActiveUid();
  if (curActive !== uid) setActiveUid(uid);
  try {
    const metaRow = data.progress.find((r) => r.topic_id === '_meta');
    if (metaRow?.done_lessons && typeof metaRow.done_lessons === 'object') {
      const m = metaRow.done_lessons;
      if (Number(m.solved) > store.get('solved', 0)) store.set('solved', Number(m.solved));
      if (m.best && typeof m.best === 'object') {
        Object.entries(m.best).forEach(([cid, val]) => {
          if (+val > store.get('best:' + cid, 0)) store.set('best:' + cid, +val);
        });
      }
      if (m.lvls && typeof m.lvls === 'object') {
        Object.entries(m.lvls).forEach(([cid, val]) => {
          if (+val > store.get('lvl:' + cid, 0)) store.set('lvl:' + cid, +val);
        });
      }
      if (m.done_lessons && typeof m.done_lessons === 'object') {
        store.set('done_lessons', { ...m.done_lessons, ...store.get('done_lessons', {}) });
      }
      if (m.real_done && typeof m.real_done === 'object') {
        store.set('real_done', { ...m.real_done, ...store.get('real_done', {}) });
      }
      if (m.review_deck && typeof m.review_deck === 'object') {
        store.set('review_deck', { ...m.review_deck, ...store.get('review_deck', {}) });
      }
      if (m.err_stats && typeof m.err_stats === 'object') {
        const e = store.get('err_stats', {});
        Object.entries(m.err_stats).forEach(([k, v]) => { if (+v > (e[k] || 0)) e[k] = +v; });
        store.set('err_stats', e);
      }
      if (m.detective && typeof m.detective === 'object') {
        store.set('detective', { ...m.detective, ...store.get('detective', {}) });
      }
      if (Array.isArray(m.exams) && m.exams.length) {
        const localEx = store.get('exams', []);
        const seen = new Set(localEx.map((x) => `${x.at}|${x.title}|${x.score}`));
        const merged = [...localEx];
        m.exams.forEach((x) => {
          const k = `${x.at}|${x.title}|${x.score}`;
          if (!seen.has(k)) { seen.add(k); merged.push(x); }
        });
        store.set('exams', merged.slice(0, 30));
      }
    }
    data.progress.forEach((r) => {
      if (r.topic_id && r.topic_id !== '_meta' && Number(r.unlocked_level) > store.get('lvl:' + r.topic_id, 0)) {
        store.set('lvl:' + r.topic_id, Number(r.unlocked_level));
      }
    });
    if (Array.isArray(data.logs) && data.logs.length) {
      const localLogs = store.get('study_log', []);
      const seen = new Set(localLogs.map((x) => `${x.type}|${x.title}|${x.score}|${x.detail}`));
      const merged = [...localLogs];
      data.logs.forEach((x) => {
        const d = x.created_at ? new Date(x.created_at) : new Date();
        const time = `${d.toLocaleDateString('vi-VN')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
        const item = { type: x.log_type, title: x.title, detail: x.detail, score: x.score || '', time };
        const k = `${item.type}|${item.title}|${item.score}|${item.detail}`;
        if (!seen.has(k)) { seen.add(k); merged.push(item); }
      });
      store.set('study_log', merged.slice(0, 80));
    }
    return true;
  } finally {
    if (curActive !== uid) setActiveUid(curActive);
  }
}

export function loginAccount(id, pin = '') {
  const acc = getAccounts().find((a) => a.id === id);
  if (!acc) return { ok: false, msg: 'Không tìm thấy tài khoản.' };
  if (acc.pin && acc.pin !== String(pin).trim()) return { ok: false, msg: 'Sai mã PIN bảo vệ.' };
  setActiveUid(acc.id);
  upsertCloudStudent(acc);
  return { ok: true, user: acc };
}

export function registerAccount({ name, grade, pin = '' }) {
  const clean = String(name || '').trim();
  if (clean.length < 2) return { ok: false, msg: 'Hãy nhập họ tên từ 2 ký tự trở lên.' };
  const g = [6, 7, 8, 9].includes(+grade) ? +grade : 6;
  const list = getAccounts();
  const id = 'hs_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
  const acc = { id, name: clean, grade: g, pin: String(pin || '').trim(), createdAt: new Date().toLocaleDateString('vi-VN') };
  list.push(acc);
  saveAccounts(list);
  setActiveUid(acc.id);
  upsertCloudStudent(acc);
  return { ok: true, user: acc };
}

export function loginGuest(grade = 8) {
  setActiveUid('guest');
  store.set('guest_grade', +grade || 8);
}

export function logoutUser() {
  setActiveUid('');
}

export function updateUserGrade(g) {
  const u = currentUser();
  if (!u || u.isGuest) return;
  const list = getAccounts().map((a) => (a.id === u.id ? { ...a, grade: +g } : a));
  saveAccounts(list);
  const next = list.find((a) => a.id === u.id);
  if (next) upsertCloudStudent(next);
}

// Nhật ký học tập chi tiết của học sinh hiện tại
export function logStudy(type, title, detail, score = '') {
  const logs = store.get('study_log', []);
  const now = new Date();
  const time = `${now.toLocaleDateString('vi-VN')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const entry = { type, title, detail, score, time };
  logs.unshift(entry);
  store.set('study_log', logs.slice(0, 80));
  const u = currentUser();
  if (u && !u.isGuest) {
    pushCloudLog(u.id, entry);
    syncCloudSnapshot();
  }
}

export const getStudyLogs = () => store.get('study_log', []);

export const isLessonDone = (lessonKey) => !!store.get('done_lessons', {})[lessonKey];
export function markLessonDone(lessonKey, title) {
  const map = store.get('done_lessons', {});
  const first = !map[lessonKey];
  map[lessonKey] = true;
  store.set('done_lessons', map);
  if (first) logStudy('lesson', title, 'Hoàn thành bài tập nhỏ ngay tại bài học', '✔ Đạt');
  else syncCloudSnapshot();
}

export const isRealExamDone = (examId) => !!store.get('real_done', {})[examId];
export function markRealExamDone(examId, title) {
  const map = store.get('real_done', {});
  const first = !map[examId];
  map[examId] = true;
  store.set('real_done', map);
  if (first) logStudy('exam', title, 'Đánh dấu đã tự giải đề trong Kho đề thi', '✔ Đã giải');
  else syncCloudSnapshot();
}

export const getTopicLevel = (cid) => store.get('lvl:' + cid, 0);
export function unlockTopicLevel(cid, lv) {
  const cur = getTopicLevel(cid);
  if (lv > cur) store.set('lvl:' + cid, lv);
  syncCloudSnapshot(cid);
}

// Màn hình đăng nhập / chuyển tài khoản học sinh (hỗ trợ cả tìm hồ sơ từ Cloud Supabase)
export function renderAuthScreen(host, onDone) {
  const list = getAccounts();
  let mode = list.length ? 'login' : 'reg';
  let selId = list[0]?.id || '';
  let cloudResults = [];
  let cloudQuery = '';
  let cloudMsg = '';

  const draw = () => {
    const selAcc = list.find((a) => a.id === selId);
    const curCloud = cloudResults.find((a) => a.uid === selId);
    host.innerHTML = `
      <div class="auth-page">
        <div class="card auth-box">
          <div class="center">
            <div style="font-size:42px">🎒</div>
            <h1 style="margin:4px 0">Đăng nhập Học Toán 3D</h1>
            <p class="muted">Lưu tiến độ sao, bài đã học, 3 cấp độ luyện tập & lịch sử thi đồng bộ qua Cloud Supabase.</p>
          </div>
          <div class="tabs-g" style="justify-content:center;margin:14px 0">
            ${list.length ? `<button class="${mode === 'login' ? 'on' : ''}" id="tabLogin">Trên máy này (${list.length})</button>` : ''}
            <button class="${mode === 'reg' ? 'on' : ''}" id="tabReg">+ Tạo hồ sơ mới</button>
            <button class="${mode === 'cloud' ? 'on' : ''}" id="tabCloud">☁️ Tải từ Cloud</button>
          </div>
          ${mode === 'login' && list.length ? `
            <div class="acc-list">
              ${list.map((a) => `<button class="acc-item${a.id === selId ? ' on' : ''}" data-id="${a.id}">
                <div><b>${esc(a.name)}</b><div class="muted">Lớp ${a.grade} · Tạo ngày ${esc(a.createdAt)}</div></div>
                <span>${a.pin ? '🔒 Có PIN' : 'Mở ngay →'}</span>
              </button>`).join('')}
            </div>
            ${selAcc?.pin ? `<label class="sel"><span>Nhập mã PIN của ${esc(selAcc.name)}</span><input id="lPin" type="password" inputmode="numeric" placeholder="Nhập mã PIN"></label>` : ''}
            <div id="aMsg" class="warn" style="margin:6px 0"></div>
            <button class="btn big" style="width:100%;margin-top:8px" id="btnLogin">Vào học & Đồng bộ Cloud</button>
          ` : mode === 'cloud' ? `
            <p class="muted" style="margin-top:0">Đã tạo hồ sơ trên máy khác? Nhập tên em để tải hồ sơ và toàn bộ lịch sử từ Supabase.</p>
            <div class="ans" style="margin-bottom:8px">
              <input id="cName" value="${esc(cloudQuery)}" placeholder="Nhập tên học sinh..." style="flex:1;min-width:140px">
              <button class="btn" id="btnSearchCloud">Tìm</button>
            </div>
            ${cloudResults.length ? `<div class="acc-list">
              ${cloudResults.map((a) => `<button class="acc-item${a.uid === selId ? ' on' : ''}" data-cid="${esc(a.uid)}">
                <div><b>${esc(a.name)}</b><div class="muted">Lớp ${a.grade} · Cloud Supabase</div></div>
                <span>${a.pin ? '🔒 Có PIN' : 'Tải về →'}</span>
              </button>`).join('')}
            </div>
            ${curCloud?.pin ? `<label class="sel"><span>Nhập mã PIN của ${esc(curCloud.name)}</span><input id="cPin" type="password" inputmode="numeric" placeholder="Nhập mã PIN"></label>` : ''}
            <button class="btn big" style="width:100%;margin-top:8px" id="btnPullCloud">Tải hồ sơ & Vào học</button>` : ''}
            <div id="aMsg" class="muted" style="margin:8px 0">${esc(cloudMsg)}</div>
          ` : `
            <label class="sel"><span>Họ và tên học sinh *</span><input id="rName" placeholder="Ví dụ: Nguyễn Minh Anh"></label>
            <label class="sel"><span>Đang học lớp</span>
              <select id="rGrade">
                <option value="6">Toán lớp 6</option>
                <option value="7">Toán lớp 7</option>
                <option value="8" selected>Toán lớp 8</option>
                <option value="9">Toán lớp 9 (Ôn thi vào 10)</option>
              </select>
            </label>
            <label class="sel"><span>Mã PIN 4 số (không bắt buộc — dùng để đồng bộ & bảo vệ hồ sơ)</span><input id="rPin" type="password" inputmode="numeric" maxlength="8" placeholder="Để trống nếu không cần khóa"></label>
            <div id="aMsg" class="warn" style="margin:6px 0"></div>
            <button class="btn big" style="width:100%;margin-top:8px" id="btnReg">Tạo hồ sơ & Bắt đầu học</button>
          `}
          <div class="center" style="margin-top:12px">
            <button class="chip" id="btnGuest">Vào học thử nhanh (Chế độ Khách)</button>
          </div>
        </div>
      </div>`;

    host.querySelector('#tabLogin')?.addEventListener('click', () => { mode = 'login'; draw(); });
    host.querySelector('#tabReg')?.addEventListener('click', () => { mode = 'reg'; draw(); });
    host.querySelector('#tabCloud')?.addEventListener('click', () => { mode = 'cloud'; draw(); });
    host.querySelectorAll('.acc-item[data-id]').forEach((b) => { b.onclick = () => { selId = b.dataset.id; draw(); }; });
    host.querySelectorAll('.acc-item[data-cid]').forEach((b) => { b.onclick = () => { selId = b.dataset.cid; draw(); }; });
    host.querySelector('#btnGuest').onclick = () => { loginGuest(8); onDone(); };

    if (mode === 'login' && list.length) {
      host.querySelector('#btnLogin').onclick = async () => {
        const pin = host.querySelector('#lPin')?.value || '';
        const res = loginAccount(selId, pin);
        if (!res.ok) { host.querySelector('#aMsg').textContent = res.msg; return; }
        await pullCloudAccount(res.user.id);
        onDone();
      };
    } else if (mode === 'cloud') {
      const doSearch = async () => {
        cloudQuery = host.querySelector('#cName')?.value || '';
        cloudMsg = 'Đang tìm kiếm trên Supabase...';
        draw();
        cloudResults = await findCloudStudents(cloudQuery);
        selId = cloudResults[0]?.uid || '';
        cloudMsg = cloudResults.length ? `Tìm thấy ${cloudResults.length} hồ sơ.` : 'Không tìm thấy hồ sơ nào khớp hoặc đang mất mạng.';
        draw();
      };
      host.querySelector('#btnSearchCloud').onclick = doSearch;
      host.querySelector('#cName')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doSearch(); } });
      host.querySelector('#btnPullCloud')?.addEventListener('click', async () => {
        const picked = cloudResults.find((x) => x.uid === selId);
        if (!picked) return;
        const pin = host.querySelector('#cPin')?.value || '';
        if (picked.pin && picked.pin !== String(pin).trim()) {
          host.querySelector('#aMsg').className = 'warn';
          host.querySelector('#aMsg').textContent = 'Sai mã PIN bảo vệ.';
          return;
        }
        const curList = getAccounts();
        const createdAt = picked.created_at ? new Date(picked.created_at).toLocaleDateString('vi-VN') : new Date().toLocaleDateString('vi-VN');
        const localAcc = { id: picked.uid, name: picked.name, grade: +picked.grade || 8, pin: picked.pin || '', createdAt };
        const nextList = curList.some((x) => x.id === localAcc.id) ? curList.map((x) => (x.id === localAcc.id ? localAcc : x)) : [...curList, localAcc];
        saveAccounts(nextList);
        setActiveUid(localAcc.id);
        await pullCloudAccount(localAcc.id);
        onDone();
      });
    } else {
      host.querySelector('#btnReg').onclick = () => {
        const name = host.querySelector('#rName').value;
        const grade = host.querySelector('#rGrade').value;
        const pin = host.querySelector('#rPin').value;
        const res = registerAccount({ name, grade, pin });
        if (!res.ok) { host.querySelector('#aMsg').textContent = res.msg; return; }
        logStudy('account', 'Tạo hồ sơ học sinh', `Lớp ${res.user.grade}`, 'Bắt đầu');
        onDone();
      };
    }
  };
  draw();
}