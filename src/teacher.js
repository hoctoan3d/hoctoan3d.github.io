// Góc giáo viên: (1) khung kế hoạch bài dạy theo Phụ lục IV CV 5512 từ nội dung một bài; (2) phiếu bài tập in kèm đáp án
import { GRADES, byId, MACH } from './content.js';
import { getLessonData } from './lessons.js';
import { LEVELS, getGeneratorsByLevel } from './levels.js';
import { DETECTIVE } from './detective.js';
import { MODELS } from './three3d.js';
import { store, fm, esc } from './util.js';
import { MON_THCS, GIAO_AN } from './giao-an/index.js';

const SITE = 'https://hoctoan3d.github.io/';
const NL = {
  so: ['Tư duy và lập luận toán học: giải thích được từng bước biến đổi, tính toán.', 'Giải quyết vấn đề toán học: chọn được cách làm và kiểm tra lại kết quả.', 'Giao tiếp toán học: trình bày lời giải rõ ràng, dùng đúng kí hiệu.'],
  hinh: ['Sử dụng công cụ, phương tiện học toán: dùng mô hình trực quan, thước, compa để quan sát, đo, kiểm chứng.', 'Tư duy và lập luận toán học: lập luận được các bước tính, chứng minh đơn giản.', 'Mô hình hóa toán học: chuyển tình huống thực tế về bài toán hình học.'],
  tk: ['Mô hình hóa toán học: biểu diễn dữ liệu thực tế bằng bảng, biểu đồ hoặc mô hình xác suất.', 'Giao tiếp toán học: đọc, mô tả và nhận xét được dữ liệu.', 'Sử dụng công cụ, phương tiện học toán: dùng bảng tính hoặc mô hình để xử lí dữ liệu.'],
};
const VIZ_NAME = (v) => (v[0] === '3d' ? MODELS[v[1]]?.name : v[2] || v[1]);

// Đổi HTML câu hỏi (phân số dạng khối) sang dạng đọc được trong Word
const plain = (h) => String(h || '')
  .replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '($1)/($2)')
  .replace(/<div class="hint">.*?<\/div>/g, '').replace(/<br\s*\/?>/g, '; ');

function answerOf(q) {
  if (q.type === 'mc') return `${'ABCD'[q.ans]}. ${q.choices[q.ans]}`;
  if (q.type === 'pair') return `(x; y) = (${fm(q.ans[0])}; ${fm(q.ans[1])})`;
  return q.pi ? `${fm(q.ans, 4)}π` : fm(q.ans, 4);
}
const qBlock = (q, n) => `<p><b>Câu ${n}.</b> ${q.q}${q.type === 'mc' ? '<br>' + q.choices.map((t, j) => `${'ABCD'[j]}. ${t}`).join('&nbsp;&nbsp;&nbsp; ') : ''}</p>`;
const aBlock = (q, n) => `<p><b>Câu ${n}:</b> ${answerOf(q)}. <i>${q.sol}</i></p>`;
const steps4 = (a, b, c, d) => `<p><b>d) Tổ chức thực hiện:</b></p><ul><li><b>Chuyển giao nhiệm vụ:</b> ${a}</li><li><b>Thực hiện nhiệm vụ:</b> ${b}</li><li><b>Báo cáo, thảo luận:</b> ${c}</li><li><b>Kết luận, nhận định:</b> ${d}</li></ul>`;

function buildKHBD(c, idx, o) {
  const L = getLessonData(c, idx);
  const prev = idx > 0 ? getLessonData(c, idx - 1) : null;
  const tiet = Math.max(1, Math.min(4, +o.tiet || 1));
  const total = 45 * tiet;
  const t1 = 5, t4 = 5, t2 = Math.round((total - 10) * 0.55), t3 = total - t1 - t2 - t4;
  const lvNLS = c.g <= 7 ? 'TC1' : 'TC2';
  const opener = (prev ? prev.mini : L.mini).slice(0, 2).map((fn) => fn());
  const miniQ = L.mini.map((fn) => fn());
  const pool2 = getGeneratorsByLevel(c, 2);
  const g2 = pool2[Math.floor(Math.random() * pool2.length)]();
  let hinge = null;
  for (let t = 0; t < 12 && !hinge; t++) { const fn = [...L.mini, ...pool2][t % (L.mini.length + pool2.length)]; const q = fn(); if (q.type === 'mc') hinge = q; }
  const pool3 = getGeneratorsByLevel(c, 3);
  const vd = pool3[Math.floor(Math.random() * pool3.length)]();
  const det = DETECTIVE.find((d) => d.cid === c.id && d.wrong >= 0);
  const practice = [...miniQ, g2];
  const viz = c.viz.map(VIZ_NAME).filter(Boolean);
  const link = `${SITE}#cd-${c.id}-mh`;
  const nl = NL[c.m] || NL.so;
  const sp = '&nbsp;';
  return `
<p>Trường: ${esc(o.truong || '……………………')}${sp.repeat(6)}Tổ: ${esc(o.to || 'Toán – Tin')}<br>Họ và tên giáo viên: ${esc(o.gv || '……………………')}</p>
<h2 style="text-align:center">TÊN BÀI DẠY: BÀI ${L.num}. ${esc(L.title).toUpperCase()}</h2>
<p style="text-align:center">Môn học: Toán; lớp: ${c.g}<br>Thời gian thực hiện: ${tiet} tiết</p>
<h3>I. MỤC TIÊU</h3>
<p><b>1. Về kiến thức:</b> Sau bài học, học sinh ghi nhớ và vận dụng được:</p><ul>${L.th.map((x) => `<li>${x}</li>`).join('')}</ul>
<p><b>2. Về năng lực:</b></p><ul>${nl.map((x) => `<li>${x}</li>`).join('')}<li>Tự chủ và tự học: tự kiểm tra bài làm, tự sửa lỗi theo gợi ý.</li></ul>
<p><b>3. Về phẩm chất:</b></p><ul><li>Chăm chỉ: hoàn thành đủ phiếu luyện tập, tự sửa câu sai.</li><li>Trung thực: chấm chéo đúng theo đáp án, ghi nhận xét cụ thể.</li></ul>
<h3>II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU</h3>
<ul><li>GV: SGK Toán ${c.g} (Kết nối tri thức với cuộc sống); tivi hoặc máy chiếu; phiếu học tập (phần Phụ lục).</li>
<li>Mô hình trực quan trên Học Toán 3D: ${viz.map(esc).join('; ')} – mở tại ${link}</li>
<li>HS: SGK, vở, thước, máy tính cầm tay; bảng con hoặc thẻ A/B/C/D.</li></ul>
<h3>III. TIẾN TRÌNH DẠY HỌC</h3>
<h4>1. Hoạt động 1: Mở đầu – Nhớ lại và nêu vấn đề (${t1} phút)</h4>
<p><b>a) Mục tiêu:</b> HS tự nhớ lại kiến thức cũ cần dùng; quan sát mô hình, nảy ra câu hỏi của bài.</p>
<p><b>b) Nội dung:</b> HS làm nhanh ra nháp, chưa mở sách:</p>${opener.map((q, i) => qBlock(q, i + 1)).join('')}
<p>GV cho xem mô hình "${esc(viz[0] || 'trực quan')}" và hỏi: "Em đoán bài hôm nay sẽ giúp ta tính hoặc giải thích được điều gì?"</p>
<p><b>c) Sản phẩm:</b></p>${opener.map((q, i) => aBlock(q, i + 1)).join('')}<p>Dự đoán của HS về nội dung bài.</p>
${steps4('GV chiếu 2 câu hỏi, HS làm cá nhân 2 phút.', 'HS tự viết câu trả lời; GV quan sát, ghi lại các câu trả lời khác nhau.', '1–2 HS nêu đáp án, cả lớp giơ tay xác nhận.', 'GV chốt nhanh kiến thức cũ, dẫn vào Bài ' + L.num + '.')}
<h4>2. Hoạt động 2: Hình thành kiến thức mới (${t2} phút)</h4>
<p><b>a) Mục tiêu:</b> Mục tiêu kiến thức ở phần I; năng lực ${esc(nl[0].split(':')[0].toLowerCase())}.</p>
<p><b>b) Nội dung:</b> HS đọc SGK [thầy/cô đối chiếu trang], kết hợp quan sát mô hình, rút ra các kiến thức:</p><ul>${L.th.map((x) => `<li>${x}</li>`).join('')}</ul>
<p>Ví dụ mẫu (GV làm, vừa làm vừa nói cách nghĩ): ${L.ex[0]}</p>
${hinge ? `<p>Câu hỏi kiểm tra hiểu bài (cả lớp giơ thẻ):</p>${qBlock(hinge, 1)}` : ''}
<p><b>c) Sản phẩm:</b> Kiến thức chốt như trên. Lời giải ví dụ: ${L.ex[1]}${hinge ? `<br>Câu kiểm tra: ${answerOf(hinge)}. ${hinge.sol}` : ''}</p>
${steps4('GV giao HS làm theo cặp: đọc SGK, quan sát mô hình, trả lời câu hỏi gợi mở.', 'HS thảo luận; GV hỗ trợ theo bậc (nhắc kiến thức → gợi bước đầu), chưa đưa đáp án ngay.', 'Đại diện 1–2 cặp trình bày; cặp khác bổ sung. Với câu kiểm tra: nếu trên 1/4 lớp chọn sai, GV hỏi em chọn sai nói cách nghĩ.', `GV chốt kiến thức (đóng khung) và nhắc lỗi hay gặp: ${plain(L.err)}`)}
<h4>3. Hoạt động 3: Luyện tập (${t3} phút)</h4>
<p><b>a) Mục tiêu:</b> Vận dụng kiến thức vừa học; phát hiện và sửa lỗi sai thường gặp.</p>
<p><b>b) Nội dung (Phiếu học tập):</b></p>${practice.map((q, i) => qBlock(q, i + 1)).join('')}
${det ? `<p><b>Câu ${practice.length + 1} (tìm lỗi sai).</b> ${det.q} Bạn ${det.who} giải: ${det.steps.map((s, j) => `(${j + 1}) ${s}`).join('; ')}. Bước nào sai? Sửa lại.</p>` : ''}
<p><b>c) Sản phẩm:</b></p>${practice.map((q, i) => aBlock(q, i + 1)).join('')}${det ? `<p><b>Câu ${practice.length + 1}:</b> Sai ở bước (${det.wrong + 1}). ${det.why} Sửa: ${det.fix}</p>` : ''}
${steps4('HS làm cá nhân vào phiếu; em xong trước làm thêm câu cuối.', 'GV đi quanh lớp, hỗ trợ HS chậm bằng gợi ý từng bậc.', 'HS đổi phiếu chấm chéo theo đáp án GV chiếu; 1 HS chữa câu khó nhất trên bảng.', 'GV nhận xét lỗi phổ biến, tuyên dương bài làm tốt.')}
<h4>4. Hoạt động 4: Vận dụng (${t4} phút trên lớp, hoàn thành ở nhà)</h4>
<p><b>a) Mục tiêu:</b> Vận dụng kiến thức vào bài toán tổng hợp hoặc tình huống thực tế.</p>
<p><b>b) Nội dung:</b></p>${qBlock(vd, 1)}
<p><b>c) Sản phẩm:</b></p>${aBlock(vd, 1)}
${steps4('GV giao bài, HS đọc đề, xác định dữ kiện ngay trên lớp.', 'HS làm ở nhà; có thể luyện thêm tại ' + `${SITE}#cd-${c.id}-lt` + ' (Cấp 2, Cấp 3).', 'Đầu tiết sau 1–2 HS trình bày.', 'GV nhận xét, chốt cách làm.')}
${o.nls ? `<p><b>Tích hợp năng lực số – NLS 5.3 (${lvNLS}):</b> HS (theo nhóm) dùng mô hình trên Học Toán 3D (${link}) để đổi số đo, kiểm chứng kết quả tự tính; ghi lại một trường hợp kết quả khác nhau và giải thích. Đánh giá qua phiếu ghi kết quả của nhóm.</p>` : ''}
<h3>Điều chỉnh sau bài dạy</h3><p>……………………………………………………………</p>
<hr><p style="font-size:11pt"><i>Khung gợi ý do Học Toán 3D tạo từ nội dung Bài ${L.num} (Toán ${c.g}, Chương ${c.n}). Số liệu bài tập sinh ngẫu nhiên, đáp án đã tính sẵn. Thầy/cô cần đối chiếu SGK, chỉnh mục tiêu theo yêu cầu cần đạt và điều kiện lớp trước khi dùng.</i></p>`;
}

function buildSheet(c, lv, n, o) {
  const gens = getGeneratorsByLevel(c, lv);
  const qs = Array.from({ length: n }, (_, i) => gens[(i + Math.floor(Math.random() * gens.length)) % gens.length]());
  const lvName = LEVELS.find((x) => x.lv === lv).name;
  return `
<div class="sheet-page"><p>Trường: ${esc(o.truong || '……………………')}${'&nbsp;'.repeat(8)}Lớp: ……… Họ và tên: ……………………………</p>
<h2 style="text-align:center">PHIẾU BÀI TẬP – TOÁN ${c.g}</h2><p style="text-align:center">Chương ${c.n}. ${esc(c.t)} · ${lvName}</p>
${qs.map((q, i) => qBlock(q, i + 1) + (q.type === 'mc' ? '' : '<p class="sheet-line">Bài làm: …………………………………………………………………………</p>')).join('')}</div>
<div class="sheet-page sheet-key"><h3>ĐÁP ÁN – Phiếu bài tập Toán ${c.g}, Chương ${c.n} (${lvName})</h3>${qs.map((q, i) => aBlock(q, i + 1)).join('')}</div>`;
}

function downloadDoc(html, name) {
  const doc = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(name)}</title>
<style>@page{size:21cm 29.7cm;margin:2cm 2cm 2cm 3cm}body{font-family:"Times New Roman";font-size:13pt;line-height:1.35}h2{font-size:14pt}h3{font-size:13pt}h4{font-size:13pt;margin:10pt 0 4pt}</style></head><body>${plain(html)}</body></html>`;
  const blob = new Blob(['﻿', doc], { type: 'application/msword' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

export function mountTeacherPage(app, headerHtml, footerHtml) {
  const o = store.rawGet('teacher_info', { truong: '', to: 'Toán – Tin', gv: '' });
  let g = 8, cid = '8-1', idx = 0;
  const chapterOpts = () => GRADES.find((x) => x.g === g).list.map((c) => `<option value="${c.id}" ${c.id === cid ? 'selected' : ''}>Chương ${c.n}. ${esc(c.t)}</option>`).join('');
  const lessonOpts = () => byId(cid).l.map((t, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>Bài ${byId(cid).b[0] + i}. ${esc(t)}</option>`).join('');
  app.innerHTML = `${headerHtml}<main>
  <div class="crumb no-print"><a href="#home">Trang chủ</a> › Góc giáo viên</div>
  <h1 class="no-print">👩‍🏫 Góc giáo viên</h1>
  <div class="card no-print">
    <p class="muted" style="margin-top:0">Tạo nhanh <b>khung kế hoạch bài dạy theo Phụ lục IV Công văn 5512</b> từ nội dung một bài trong app, hoặc <b>phiếu bài tập</b> có đáp án để in. Đây là bản nháp: thầy cô đối chiếu SGK và chỉnh lại trước khi dùng. Mọi thứ tạo ngay trên máy, không gửi dữ liệu đi đâu.</p>
    <div class="form-grid">
      <label>Trường <input id="tTruong" value="${esc(o.truong)}" placeholder="THCS …"></label>
      <label>Tổ <input id="tTo" value="${esc(o.to)}"></label>
      <label>Giáo viên <input id="tGv" value="${esc(o.gv)}" placeholder="Họ và tên"></label>
      <label>Lớp <select id="tG">${[6, 7, 8, 9].map((x) => `<option ${x === g ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      <label>Chương <select id="tC">${chapterOpts()}</select></label>
      <label>Bài <select id="tL">${lessonOpts()}</select></label>
    </div>
    <div class="grid2" style="margin-top:12px">
      <div class="card" style="margin:0"><h3>📄 Khung kế hoạch bài dạy (5512)</h3>
        <label>Số tiết <select id="tTiet"><option>1</option><option>2</option><option>3</option></select></label>
        <label style="display:block;margin:8px 0"><input type="checkbox" id="tNls"> Thêm 1 địa chỉ tích hợp năng lực số (TT 02/2025)</label>
        <button class="btn" id="mkK">Tạo khung giáo án</button></div>
      <div class="card" style="margin:0"><h3>📚 Trọn bộ giáo án Toán</h3>
        <p class="muted" style="margin:0 0 8px">Tải một file Word gồm giáo án của <b>tất cả các bài</b> trong chương đang chọn, hoặc cả lớp (mỗi bài một trang mới).</p>
        <button class="btn" id="mkCh">Tải giáo án cả chương</button> <button class="btn ghost" id="mkGr">Tải cả lớp</button></div>
      <div class="card" style="margin:0"><h3>🖨️ Phiếu bài tập kèm đáp án</h3>
        <label>Cấp độ <select id="tLv">${LEVELS.map((x) => `<option value="${x.lv}">${x.name}</option>`).join('')}</select></label>
        <label>Số câu <select id="tN"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label>
        <p class="muted" style="margin:6px 0">Phiếu dùng cả chương đã chọn; đáp án in ở trang riêng.</p>
        <button class="btn alt" id="mkS">Tạo phiếu</button></div>
    </div>
  </div>
  <div id="tOut"></div>
  <div class="card no-print"><h3>🗂️ Kho giáo án các môn THCS</h3>
    <p class="muted" style="margin-top:0">Đội giáo viên đang soạn giáo án các môn theo khung Phụ lục IV CV 5512, mỗi đợt một nhóm môn; giáo án được tổ chuyên môn soát trước khi đưa lên.</p>
    <table class="tb wide"><tr><th>Môn</th><th>Trạng thái</th><th>Ghi chú</th><th>Đã có</th></tr>${MON_THCS.map((m) => `<tr><td><b>${m.ten}</b></td><td><span class="tag" style="--c:${({ 'san-sang': '#2bb673', 'dot-2': '#4f8cff', 'dot-3': '#9b6cff', 'dot-4': '#d97706' })[m.trangThai] || '#8a94a6'}">${({ 'san-sang': 'Sẵn sàng' })[m.trangThai] || 'Đợt ' + m.trangThai.slice(4)}</span></td><td>${m.ghiChu}</td><td>${m.key === 'toan' ? '151 bài' : GIAO_AN.filter((x) => x.mon === m.key).length + ' bài'}</td></tr>`).join('')}</table>
    ${GIAO_AN.length ? `<div id="gaList">${[...new Set(GIAO_AN.map((x) => x.nhom))].map((nh) => `<div class="ga-group"><h4>${esc(nh)} <button class="btn ghost" data-gn="${esc(nh)}">⬇️ Tải cả nhóm (.doc)</button></h4>${GIAO_AN.map((x, i) => (x.nhom === nh ? `<button class="chip" data-ga="${i}">${esc(x.ten)}</button>` : '')).join(' ')}</div>`).join('')}</div>` : ''}
  </div>
  </main>${footerHtml}`;
  const $ = (id) => document.getElementById(id);
  const saveInfo = () => { o.truong = $('tTruong').value.trim(); o.to = $('tTo').value.trim(); o.gv = $('tGv').value.trim(); store.rawSet('teacher_info', o); return o; };
  $('tG').onchange = () => { g = +$('tG').value; cid = GRADES.find((x) => x.g === g).list[0].id; idx = 0; $('tC').innerHTML = chapterOpts(); $('tL').innerHTML = lessonOpts(); };
  $('tC').onchange = () => { cid = $('tC').value; idx = 0; $('tL').innerHTML = lessonOpts(); };
  $('tL').onchange = () => { idx = +$('tL').value; };
  const out = $('tOut');
  const show = (html, fname, kind) => {
    out.innerHTML = `<div class="card no-print tools-bar"><b>${({ k: 'Khung giáo án', g: 'Giáo án' })[kind] || 'Phiếu bài tập'} đã ${kind === 'g' ? 'mở' : 'tạo'}.</b> <button class="btn" id="dl">⬇️ Tải file Word (.doc)</button> <button class="btn ghost" id="pr">🖨️ In</button>${kind === 'g' ? '' : ' <button class="btn ghost" id="re">🔄 Đổi số liệu</button>'}</div><div class="card print-area doc-preview">${html}</div>`;
    $('dl').onclick = () => downloadDoc(html, fname);
    $('pr').onclick = () => window.print();
    if ($('re')) $('re').onclick = () => (kind === 'k' ? $('mkK') : $('mkS')).click();
    out.scrollIntoView({ behavior: 'smooth' });
  };
  $('mkK').onclick = () => {
    const c = byId(cid), info = { ...saveInfo(), tiet: $('tTiet').value, nls: $('tNls').checked };
    const L = getLessonData(c, idx);
    show(buildKHBD(c, idx, info), `KHBD-Toan${c.g}-Bai${L.num}.doc`, 'k');
  };
  const bulk = (cs, fname, title) => {
    const info = { ...saveInfo(), tiet: $('tTiet').value, nls: $('tNls').checked };
    const pages = [];
    cs.forEach((c) => c.l.forEach((_, i) => pages.push(buildKHBD(c, i, info))));
    const brk = '<br clear="all" style="page-break-before:always">';
    const html = `<h2 style="text-align:center">${title}</h2><p style="text-align:center">${pages.length} bài · khung Phụ lục IV CV 5512 · Học Toán 3D</p>${brk}${pages.join(brk)}`;
    downloadDoc(html, fname);
    out.innerHTML = `<div class="card no-print"><b>Đã tạo file ${esc(fname)}</b> gồm giáo án ${pages.length} bài. Nếu trình duyệt chưa tải, bấm lại nút.</div>`;
  };
  $('mkCh').onclick = () => { const c = byId(cid); bulk([c], `Giao-an-Toan${c.g}-Chuong${c.n}.doc`, `GIÁO ÁN TOÁN ${c.g} – CHƯƠNG ${c.n}. ${esc(c.t).toUpperCase()}`); };
  $('mkGr').onclick = () => { const G = GRADES.find((x) => x.g === g); bulk(G.list, `Giao-an-Toan${g}-ca-nam.doc`, `GIÁO ÁN TOÁN ${g} – CẢ NĂM`); };
  const gaHead = () => { const i = saveInfo(); return `<p>Trường: ${esc(i.truong || '……………………')}${'&nbsp;'.repeat(6)}Tổ: ${esc(i.to || '……………………')}<br>Họ và tên giáo viên: ${esc(i.gv || '……………………')}</p>`; };
  document.querySelectorAll('#gaList [data-ga]').forEach((b) => (b.onclick = () => { const x = GIAO_AN[+b.dataset.ga]; show(gaHead() + x.html, `KHBD-${x.mon}-${x.lop}-${x.bai}.doc`, 'g'); }));
  document.querySelectorAll('#gaList [data-gn]').forEach((b) => (b.onclick = () => {
    const xs = GIAO_AN.filter((x) => x.nhom === b.dataset.gn), brk = '<br clear="all" style="page-break-before:always">';
    const fname = `Giao-an-${xs[0].mon}-${xs[0].lop}-${xs[0].bai.split('-')[0]}.doc`;
    downloadDoc(xs.map((x) => gaHead() + x.html).join(brk), fname);
    out.innerHTML = `<div class="card no-print"><b>Đã tạo file ${esc(fname)}</b> gồm ${xs.length} tiết. Nếu trình duyệt chưa tải, bấm lại nút.</div>`;
  }));
  $('mkS').onclick = () => {
    const c = byId(cid), lv = +$('tLv').value;
    show(buildSheet(c, lv, +$('tN').value, saveInfo()), `Phieu-bai-tap-Toan${c.g}-Chuong${c.n}-Cap${lv}.doc`, 's');
  };
}
