// Dữ liệu & bộ sinh đề cho 4 mục tiêu: Lấy lại gốc, Luyện đề kiểm tra, Thi vào lớp 10, Thi HSG
import { GRADES, byId } from './content.js';
import { fm, frac, gcd, ri, pick, shuffle, sq, p, Q, MC, PI, sup, poly, TRIPLES } from './qkit.js';

// ---------- 1. Mục tiêu Lấy lại gốc ----------
export const ROOT_TRACKS = [
  {
    g: 6,
    title: 'Lấy lại gốc Toán lớp 6',
    desc: 'Nắm chắc số tự nhiên, chia hết, số nguyên âm, phân số – thập phân và các hình phẳng cơ bản.',
    steps: [
      { title: 'Chặng 1: Số tự nhiên & Tính chia hết', ids: ['6-1', '6-2'], note: 'Thứ tự phép tính, lũy thừa, số nguyên tố, ƯCLN và BCNN.' },
      { title: 'Chặng 2: Số nguyên âm & Trục số', ids: ['6-3'], note: 'Cộng trừ nhân chia số âm, quy tắc dấu ngoặc.' },
      { title: 'Chặng 3: Phân số & Số thập phân', ids: ['6-6', '6-7'], note: 'Quy đồng, rút gọn, hai bài toán phân số và tỉ số phần trăm.' },
      { title: 'Chặng 4: Hình phẳng, Đối xứng & Thống kê', ids: ['6-4', '6-5', '6-8', '6-9'], note: 'Chu vi – diện tích tứ giác, góc, trung điểm, xác suất thực nghiệm.' },
    ],
  },
  {
    g: 7,
    title: 'Lấy lại gốc Toán lớp 7',
    desc: 'Làm chủ số hữu tỉ, tỉ lệ thức, đa thức một biến, đường song song, tam giác bằng nhau và hình hộp/lăng trụ.',
    steps: [
      { title: 'Chặng 1: Số hữu tỉ & Số thực', ids: ['7-1', '7-2'], note: 'Phép tính phân số âm/dương, căn bậc hai số học, giá trị tuyệt đối.' },
      { title: 'Chặng 2: Tỉ lệ thức & Đại lượng tỉ lệ', ids: ['7-6'], note: 'Dãy tỉ số bằng nhau, bài toán tỉ lệ thuận – nghịch.' },
      { title: 'Chặng 3: Biểu thức đại số & Đa thức', ids: ['7-7'], note: 'Giá trị biểu thức, bậc và nghiệm của đa thức một biến.' },
      { title: 'Chặng 4: Hình học 7 & Khối 3D đầu tiên', ids: ['7-3', '7-4', '7-9', '7-10', '7-5', '7-8'], note: 'Góc, song song, tam giác bằng nhau, bất đẳng thức tam giác, hình hộp – lăng trụ.' },
    ],
  },
  {
    g: 8,
    title: 'Lấy lại gốc Toán lớp 8',
    desc: 'Nền tảng bắt buộc để lên lớp 9: 7 hằng đẳng thức, phân thức, phương trình – hàm số bậc nhất, Thalès & Pythagore.',
    steps: [
      { title: 'Chặng 1: Đa thức & 7 Hằng đẳng thức', ids: ['8-1', '8-2'], note: 'Nhân chia đa thức, phân tích đa thức thành nhân tử.' },
      { title: 'Chặng 2: Phân thức & Phương trình bậc nhất', ids: ['8-6', '8-7'], note: 'Điều kiện xác định, rút gọn phân thức, hàm số y = ax + b.' },
      { title: 'Chặng 3: Tứ giác, Thalès & Tam giác đồng dạng', ids: ['8-3', '8-4', '8-9'], note: 'Nhận biết tứ giác, đường trung bình, Pythagore, 3 trường hợp đồng dạng.' },
      { title: 'Chặng 4: Hình chóp đều & Xác suất', ids: ['8-10', '8-5', '8-8'], note: 'S_xq và V hình chóp tam giác/tứ giác đều, biểu đồ và xác suất.' },
    ],
  },
  {
    g: 9,
    title: 'Lấy lại gốc Toán lớp 9',
    desc: 'Lấy chắc 7–8 điểm thi vào 10 từ gốc: căn thức, hệ phương trình, parabol, hệ thức lượng và đường tròn.',
    steps: [
      { title: 'Chặng 1: Căn bậc hai & Hệ phương trình', ids: ['9-3', '9-1', '9-2'], note: 'Điều kiện xác định căn, giải hệ 2 ẩn, bất phương trình đổi chiều.' },
      { title: 'Chặng 2: Hàm số y = ax² & Phương trình bậc hai', ids: ['9-6'], note: 'Công thức nghiệm Δ, hệ thức Viète.' },
      { title: 'Chặng 3: Lượng giác & Đường tròn', ids: ['9-4', '9-5', '9-9'], note: 'sin/cos/tan, cung – quạt tròn, góc nội tiếp, tứ giác nội tiếp.' },
      { title: 'Chặng 4: Trụ – Nón – Cầu & Thống kê', ids: ['9-10', '9-7', '9-8'], note: 'Công thức 3D tròn xoay, tần số tương đối, không gian mẫu.' },
    ],
  },
];

// Sinh bài chẩn đoán mất gốc: 1 câu/chuyên đề của lớp đó (tối đa 10 câu)
export function buildDiagnosticQuestions(g) {
  const grade = GRADES.find((x) => x.g === g);
  if (!grade) return [];
  return grade.list.slice(0, 10).map((c) => {
    const fn = c.gen[0] || pick(c.gen);
    const q = fn();
    return { ...q, cid: c.id, topic: `Chương ${c.n}. ${c.t}` };
  });
}

// ---------- 2. Mục tiêu Luyện đề kiểm tra ----------
export const EXAM_PRESETS = [
  { key: '15p', name: 'Kiểm tra 15 phút', count: 10, minutes: 15, desc: '10 câu rèn phản xạ nhanh theo từng phần đầu/cuối học kỳ.' },
  { key: 'gk', name: 'Kiểm tra Giữa kỳ', count: 16, minutes: 45, desc: '16 câu cân bằng Số/Đại số và Hình học theo cấu trúc 45 phút.' },
  { key: 'ck', name: 'Kiểm tra Cuối kỳ / Tổng hợp', count: 20, minutes: 60, desc: '20 câu phủ đủ 3 mạch kiến thức toàn năm học.' },
];

export function buildExamQuestions(g, presetKey, scope = 'all') {
  const grade = GRADES.find((x) => x.g === g);
  const preset = EXAM_PRESETS.find((x) => x.key === presetKey) || EXAM_PRESETS[0];
  if (!grade) return [];
  let pool = grade.list;
  if (scope === 'hk1') pool = grade.list.slice(0, Math.ceil(grade.list.length / 2));
  else if (scope === 'hk2') pool = grade.list.slice(Math.floor(grade.list.length / 2));
  const items = [];
  for (let i = 0; i < preset.count; i++) {
    const c = pool[i % pool.length];
    const fn = c.gen[(Math.floor(i / pool.length) + ri(0, c.gen.length - 1)) % c.gen.length];
    const q = fn();
    items.push({ ...q, cid: c.id, topic: `Chương ${c.n}. ${c.t}` });
  }
  return shuffle(items);
}

// ---------- 3. Mục tiêu Ôn thi vào lớp 10 ----------
export const THI10_GENS = {
  vieteNangCao: () => {
    let x1, x2;
    do { x1 = ri(-5, 5); x2 = ri(-5, 5); } while (x1 === x2);
    const b = -(x1 + x2), c = x1 * x2;
    const sumSq = x1 * x1 + x2 * x2;
    return Q(
      `Gọi x₁, x₂ là hai nghiệm của phương trình ${poly([[1, 2], [b, 1], [c, 0]])} = 0. Tính giá trị biểu thức A = x₁² + x₂².`,
      sumSq,
      `Theo định lí Viète: x₁ + x₂ = ${fm(x1 + x2)}, x₁x₂ = ${fm(c)}.<br>Ta có x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = ${p(x1 + x2)}² − 2·${p(c)} = ${(x1 + x2) ** 2 - 2 * c}.`
    );
  },
  lapPtHcn: () => {
    const w = ri(6, 18), diff = ri(3, 10), l = w + diff;
    const per = 2 * (l + w), area = l * w;
    return Q(
      `Một mảnh vườn hình chữ nhật có chu vi ${per} m, chiều dài hơn chiều rộng ${diff} m. Tính diện tích mảnh vườn (m²).`,
      area,
      `Nửa chu vi: ${per / 2} m. Gọi chiều rộng là x (x > 0), chiều dài là x + ${diff}.<br>Ta có x + (x + ${diff}) = ${per / 2} ⇒ 2x = ${per / 2 - diff} ⇒ x = ${w}. Chiều dài = ${l} m. Diện tích = ${l}·${w} = ${area} (m²).`
    );
  },
  lapPtChuyenDong: () => {
    const v = ri(4, 9) * 5, d = v * ri(2, 4), dv = 10, t = d / v;
    const v2 = v + dv;
    if (d % v2 === 0) {
      const dt = t - d / v2;
      return Q(
        `Một ô tô đi quãng đường AB dài ${d} km. Lúc về ô tô tăng vận tốc thêm ${dv} km/h nên thời gian về ít hơn thời gian đi là ${dt} giờ. Tính vận tốc lúc đi (km/h).`,
        v,
        `Gọi vận tốc lúc đi là x (km/h, x > 0). Phương trình: ${frac(d, 'x')} − ${frac(d, `x + ${dv}`)} = ${dt}. Giải ra x = ${v} (km/h).`
      );
    }
    const v1 = 30, v2b = 45, dist = 90 * ri(1, 3);
    return Q(
      `Một xe máy đi từ A đến B với vận tốc ${v1} km/h rồi quay về với vận tốc ${v2b} km/h. Tổng thời gian cả đi và về là ${dist / v1 + dist / v2b} giờ. Tính độ dài quãng đường AB (km).`,
      dist,
      `Gọi quãng đường AB là x (km, x > 0): ${frac('x', v1)} + ${frac('x', v2b)} = ${dist / v1 + dist / v2b} ⇒ ${frac('5x', 90)} = ${dist / v1 + dist / v2b} ⇒ x = ${dist} (km).`
    );
  },
  lapPtNangSuat: () => {
    const pairs = [[6, 12, 4], [10, 15, 6], [12, 24, 8], [12, 36, 9], [15, 30, 10], [20, 30, 12]];
    const [a, b, c] = pick(pairs);
    return Q(
      `Hai đội công nhân cùng làm chung một công việc thì hoàn thành sau ${c} ngày. Nếu làm riêng thì đội I làm xong trong ${a} ngày. Hỏi đội II làm riêng xong công việc trong bao nhiêu ngày?`,
      b,
      `Mỗi ngày cả hai đội làm được ${frac(1, c)} công việc; đội I làm được ${frac(1, a)} công việc.<br>Đội II làm mỗi ngày: ${frac(1, c)} − ${frac(1, a)} = ${frac(1, b)} công việc ⇒ cần ${b} ngày.`
    );
  },
  thucTeLuongGiac: () => {
    const k = pick([1, 2, 3]);
    const h = 5 * k, d = 5 * k;
    if (Math.random() < 0.5) {
      const base = ri(10, 30);
      return Q(
        `Tại một thời điểm, tia nắng mặt trời tạo với mặt đất góc 45°, bóng của một cột cờ trên mặt đất dài ${base} m. Tính chiều cao cột cờ (m).`,
        base,
        `Chiều cao h = ${base}·tan 45° = ${base}·1 = ${base} (m).`
      );
    }
    const hyp = 2 * ri(4, 15);
    return Q(
      `Một chiếc thang dài ${hyp} m dựa vào tường tạo với mặt đất góc 60°. Chân thang cách chân tường bao nhiêu mét?`,
      hyp / 2,
      `Khoảng cách = ${hyp}·cos 60° = ${hyp}·½ = ${hyp / 2} (m).`
    );
  },
  rutGonCan: () => {
    const a = ri(2, 5), k = ri(1, 3), x = a * a;
    return Q(
      `Cho biểu thức P = ${frac(`√x + ${k}`, '√x − 1')} (với x ≥ 0, x ≠ 1). Tính giá trị của P khi x = ${x}.`,
      (a + k) / (a - 1),
      `Thay x = ${x} (√x = ${a}): P = ${frac(`${a} + ${k}`, `${a} − 1`)} = ${frac(a + k, a - 1)}${gcd(a + k, a - 1) > 1 ? '' : ''}.`
    );
  },
};

export const THI10_TOPICS = [
  {
    id: 't10-can',
    title: '1. Căn thức & Rút gọn biểu thức',
    cid: '9-3',
    summary: 'Tìm điều kiện xác định (biểu thức trong căn ≥ 0, mẫu ≠ 0), hằng đẳng thức √(A²) = |A|, trục căn thức và tính giá trị sau rút gọn.',
    mistake: 'Quên đặt điều kiện x ≥ 0 và mẫu khác 0; quên dấu giá trị tuyệt đối khi đưa A² ra khỏi căn.',
    gens: [THI10_GENS.rutGonCan, ...byId('9-3').gen],
  },
  {
    id: 't10-he',
    title: '2. Phương trình, Bất phương trình & Hệ phương trình',
    cid: '9-1',
    summary: 'Giải hệ hai phương trình bậc nhất hai ẩn bằng phương pháp thế hoặc cộng đại số; phương trình tích; phương trình chứa ẩn ở mẫu.',
    mistake: 'Không đối chiếu điều kiện xác định ở phương trình chứa ẩn ở mẫu; quên đổi chiều bất phương trình khi chia cho số âm.',
    gens: [...byId('9-1').gen, ...byId('9-2').gen],
  },
  {
    id: 't10-viete',
    title: '3. Parabol y = ax², Phương trình bậc hai & Viète',
    cid: '9-6',
    summary: 'Tính biệt thức Δ, tìm tọa độ giao điểm đường thẳng và parabol, biến đổi biểu thức đối xứng x₁² + x₂², (x₁ − x₂)² theo Viète.',
    mistake: 'Áp dụng Viète khi Δ < 0 (phương trình vô nghiệm) hoặc nhầm dấu S = −b/a.',
    gens: [THI10_GENS.vieteNangCao, ...byId('9-6').gen],
  },
  {
    id: 't10-lap-pt',
    title: '4. Giải bài toán bằng cách lập phương trình / hệ',
    cid: '9-1',
    summary: 'Các dạng kinh điển: chuyển động (xuôi/ngược dòng, đổi vận tốc), làm chung – làm riêng (năng suất), hình chữ nhật, phần trăm.',
    mistake: 'Đổi đơn vị thời gian sai (ví dụ 20 phút = ⅓ giờ chứ không phải 0,2 giờ); quên loại nghiệm không thỏa điều kiện.',
    gens: [THI10_GENS.lapPtHcn, THI10_GENS.lapPtChuyenDong, THI10_GENS.lapPtNangSuat],
  },
  {
    id: 't10-luong-giac',
    title: '5. Hệ thức lượng & Bài toán thực tế tam giác vuông',
    cid: '9-4',
    summary: 'Tỉ số lượng giác sin, cos, tan, cot góc nhọn; ứng dụng đo chiều cao, góc nâng – góc hạ, khoảng cách.',
    mistake: 'Nhầm cạnh đối với cạnh kề khi đổi góc nhọn trong tam giác vuông.',
    gens: [THI10_GENS.thucTeLuongGiac, ...byId('9-4').gen],
  },
  {
    id: 't10-duong-tron',
    title: '6. Đường tròn, Góc nội tiếp & Tứ giác nội tiếp',
    cid: '9-9',
    summary: 'Tiếp tuyến, hai tiếp tuyến cắt nhau, góc nội tiếp bằng nửa cung bị chắn, chứng minh tứ giác nội tiếp qua tổng hai góc đối 180°.',
    mistake: 'Nhầm lẫn góc ở tâm với góc nội tiếp cùng chắn một cung.',
    gens: [...byId('9-5').gen, ...byId('9-9').gen],
  },
  {
    id: 't10-khong-gian',
    title: '7. Hình trụ – Nón – Cầu & Thống kê – Xác suất',
    cid: '9-10',
    summary: 'Diện tích xung quanh, thể tích hình trụ, nón, cầu; bảng tần số tương đối và xác suất phép thử đơn giản (xu hướng đề GDPT 2018).',
    mistake: 'Đề cho đường kính nhưng lại thế trực tiếp vào công thức bán kính R; quên hệ số ⅓ ở thể tích hình nón và ⁴⁄₃ ở hình cầu.',
    gens: [...byId('9-10').gen, ...byId('9-7').gen, ...byId('9-8').gen],
  },
];

export function buildThi10Exam() {
  const qs = [];
  THI10_TOPICS.forEach((tp) => {
    for (let k = 0; k < 2; k++) {
      const q = tp.gens[(k + ri(0, tp.gens.length - 1)) % tp.gens.length]();
      qs.push({ ...q, cid: tp.cid, topic: tp.title });
    }
  });
  // Thêm 2 câu tổng hợp (lập PT và Viète) -> 16 câu (90 phút)
  qs.push({ ...THI10_GENS.lapPtChuyenDong(), cid: '9-1', topic: '4. Giải bài toán bằng cách lập phương trình / hệ' });
  qs.push({ ...THI10_GENS.vieteNangCao(), cid: '9-6', topic: '3. Parabol y = ax², Phương trình bậc hai & Viète' });
  return qs;
}

// ---------- 4. Mục tiêu Thi Học sinh giỏi & Toán nâng cao ----------
export const HSG_MODULES = [
  {
    key: 'so-hoc',
    title: 'Số học nâng cao',
    badge: 'Lớp 6–9',
    color: '#4f8cff',
    desc: 'Đồng dư thức, chữ số tận cùng, số chính phương, số nguyên tố và phương trình nghiệm nguyên.',
    problems: [
      {
        grade: 'Lớp 6–7',
        title: 'Tìm chữ số tận cùng của lũy thừa lớn',
        q: 'Tìm chữ số tận cùng của A = 7<sup>2027</sup>.',
        hints: [
          'Liệt kê chữ số tận cùng của các lũy thừa đầu tiên của 7: 7¹ = 7, 7² = 49, 7³ = 343, 7⁴ = 2401…',
          'Nhận xét chu kỳ lặp lại 4 số: 7, 9, 3, 1. Hãy lấy 2027 chia cho 4 xem dư bao nhiêu.',
        ],
        sol: 'Ta có 7⁴ = 2401 tận cùng là 1 ⇒ (7⁴)<sup>506</sup> = 7<sup>2024</sup> tận cùng là 1.<br>Suy ra 7<sup>2027</sup> = 7<sup>2024</sup>·7³ có chữ số tận cùng giống 1·343, tức là <b>3</b>.',
      },
      {
        grade: 'Lớp 8–9',
        title: 'Phương trình nghiệm nguyên dạng đưa về tích',
        q: 'Tìm tất cả các cặp số nguyên (x; y) thỏa mãn xy − 2x − 3y = 1.',
        hints: [
          'Nhóm hai hạng tử đầu: x(y − 2) − 3y = 1. Làm sao để xuất hiện nhân tử chung (y − 2)?',
          'Cộng hai vế với 6 để biến −3y + 6 = −3(y − 2), ta thu được tích (x − 3)(y − 2) = 7.',
        ],
        sol: 'xy − 2x − 3y + 6 = 7 ⇔ (x − 3)(y − 2) = 7.<br>Vì x, y ∈ ℤ nên (x − 3; y − 2) là cặp ước của 7: (1; 7), (7; 1), (−1; −7), (−7; −1).<br>Từ đó tìm được các nghiệm (x; y): <b>(4; 9), (10; 3), (2; −5), (−4; 1)</b>.',
      },
    ],
  },
  {
    key: 'dai-so',
    title: 'Đại số, Đa thức & Phương trình',
    badge: 'Lớp 7–9',
    color: '#9b6cff',
    desc: 'Phân tích đa thức bậc cao, định lí Bézout, rút gọn biểu thức đối xứng và phương trình vô tỉ.',
    problems: [
      {
        grade: 'Lớp 8',
        title: 'Phân tích đa thức x⁴ + 4 thành nhân tử',
        q: 'Chứng minh với mọi số tự nhiên n > 1 thì n⁴ + 4 là hợp số (hằng đẳng thức Sophie Germain).',
        hints: [
          'Thêm và bớt 4n² để tạo bình phương của một tổng: (n⁴ + 4n² + 4) − 4n².',
          'Áp dụng hiệu hai bình phương A² − B² với A = n² + 2 và B = 2n.',
        ],
        sol: 'n⁴ + 4 = (n² + 2)² − (2n)² = (n² − 2n + 2)(n² + 2n + 2).<br>Với n > 1 thì n² − 2n + 2 = (n − 1)² + 1 ≥ 2 và n² + 2n + 2 > 1, nên n⁴ + 4 là tích hai số lớn hơn 1 ⇒ <b>hợp số</b>.',
      },
      {
        grade: 'Lớp 9',
        title: 'Giải phương trình bằng cách đặt ẩn phụ',
        q: 'Giải phương trình x² + 3x + 2√(x² + 3x + 1) = 7.',
        hints: [
          'Nhận thấy cụm x² + 3x xuất hiện cả bên ngoài và bên trong căn.',
          'Đặt t = √(x² + 3x + 1) ≥ 0, suy ra x² + 3x = t² − 1.',
        ],
        sol: 'Đặt t = √(x² + 3x + 1) ≥ 0 ⇒ t² − 1 + 2t = 7 ⇔ (t + 4)(t − 2) = 0 ⇒ t = 2 (vì t ≥ 0).<br>Khi đó x² + 3x + 1 = 4 ⇔ x² + 3x − 3 = 0 ⇒ <b>x = (−3 ± √21)/2</b>.',
      },
    ],
  },
  {
    key: 'bat-dang-thuc',
    title: 'Bất đẳng thức & Cực trị',
    badge: 'Lớp 8–9',
    color: '#ff8c42',
    desc: 'Kỹ thuật ghép đối xứng, bất đẳng thức AM-GM (Cauchy), Bunyakovsky và chọn điểm rơi.',
    problems: [
      {
        grade: 'Lớp 8–9',
        title: 'Tìm giá trị nhỏ nhất bằng tách hằng đẳng thức',
        q: 'Tìm giá trị nhỏ nhất của biểu thức M = x² − 4xy + 5y² + 2y + 3.',
        hints: [
          'Ghép x² − 4xy với 4y² thành (x − 2y)².',
          'Phần còn lại là y² + 2y + 3 = (y + 1)² + 2.',
        ],
        sol: 'M = (x² − 4xy + 4y²) + (y² + 2y + 1) + 2 = (x − 2y)² + (y + 1)² + 2 ≥ 2.<br>Dấu "=" xảy ra khi y = −1 và x = 2y = −2. Vậy <b>min M = 2</b> tại x = −2, y = −1.',
      },
      {
        grade: 'Lớp 9',
        title: 'Chọn điểm rơi trong bất đẳng thức Cauchy (AM-GM)',
        q: 'Cho x > 0. Tìm giá trị nhỏ nhất của P = x + 9/x.',
        hints: [
          'Hai số dương x và 9/x có tích bằng hằng số 9.',
          'Áp dụng a + b ≥ 2√(ab) cho a = x, b = 9/x.',
        ],
        sol: 'Với x > 0, theo BĐT Cauchy: P = x + 9/x ≥ 2√(x·9/x) = 2·3 = 6.<br>Dấu "=" xảy ra khi x = 9/x ⇔ x = 3 (vì x > 0). Vậy <b>min P = 6</b> tại x = 3.',
      },
    ],
  },
  {
    key: 'hinh-to-hop',
    title: 'Hình học phẳng & Tổ hợp',
    badge: 'Lớp 6–9',
    color: '#2bb673',
    desc: 'Tỉ số diện tích, tam giác đồng dạng nâng cao, tứ giác nội tiếp, nguyên lí Dirichlet và đếm tổ hợp.',
    problems: [
      {
        grade: 'Lớp 6–7',
        title: 'Nguyên lí Dirichlet (Chuồng bồ câu)',
        q: 'Trong một lớp có 37 học sinh. Chứng minh có ít nhất 4 học sinh sinh cùng một tháng.',
        hints: [
          'Một năm có bao nhiêu tháng? Coi 12 tháng là 12 "chiếc hộp".',
          'Nếu mỗi tháng có tối đa 3 học sinh sinh ra thì cả lớp có nhiều nhất bao nhiêu bạn?',
        ],
        sol: 'Giả sử mỗi trong 12 tháng có không quá 3 học sinh sinh ra ⇒ tổng số học sinh tối đa là 12·3 = 36 < 37 (vô lí).<br>Vậy theo nguyên lí Dirichlet, chắc chắn có ít nhất <b>4 học sinh</b> sinh cùng một tháng.',
      },
      {
        grade: 'Lớp 8–9',
        title: 'Tỉ số diện tích hai tam giác đồng dạng',
        q: 'ΔABC có đường trung bình MN (M ∈ AB, N ∈ AC). Biết S<sub>ΔAMN</sub> = 12 cm², tính diện tích tứ giác MNCB.',
        hints: [
          'MN là đường trung bình nên MN // BC và MN = ½BC ⇒ ΔAMN ∽ ΔABC theo tỉ số k = ½.',
          'Tỉ số diện tích bằng k² = ¼.',
        ],
        sol: 'ΔAMN ∽ ΔABC theo tỉ số k = ½ ⇒ S<sub>ΔAMN</sub> / S<sub>ΔABC</sub> = k² = ¼ ⇒ S<sub>ΔABC</sub> = 4·12 = 48 (cm²).<br>Suy ra S<sub>MNCB</sub> = 48 − 12 = <b>36 cm²</b>.',
      },
    ],
  },
];

// Bộ sinh đề Đấu trường HSG / Violympic (10 câu nâng cao)
export const HSG_GENS = [
  // 1. Chữ số tận cùng của a^n
  () => {
    const base = pick([2, 3, 7, 8]), exp = ri(100, 999);
    const cyc = { 2: [6, 2, 4, 8], 3: [1, 3, 9, 7], 7: [1, 7, 9, 3], 8: [6, 8, 4, 2] }[base];
    const ans = cyc[exp % 4];
    return Q(
      `Tìm chữ số tận cùng của số ${base}<sup>${exp}</sup>.`,
      ans,
      `Lũy thừa cơ số ${base} có chu kì chữ số tận cùng độ dài 4. Vì ${exp} chia 4 dư ${exp % 4} nên chữ số tận cùng là <b>${ans}</b>.`
    );
  },
  // 2. Đếm số ước nguyên dương của một số từ phân tích thừa số nguyên tố
  () => {
    const a = ri(2, 5), b = ri(1, 4), c = ri(1, 2);
    const n = 2 ** a * 3 ** b * 5 ** c;
    const ans = (a + 1) * (b + 1) * (c + 1);
    return Q(
      `Số ${n} = 2<sup>${a}</sup>·3<sup>${b}</sup>·5<sup>${c}</sup> có tất cả bao nhiêu ước tự nhiên?`,
      ans,
      `Số ước tự nhiên của p₁<sup>a</sup>·p₂<sup>b</sup>·p₃<sup>c</sup> là (a + 1)(b + 1)(c + 1) = (${a} + 1)(${b} + 1)(${c} + 1) = ${ans}.`
    );
  },
  // 3. GTNN của biểu thức x + a²/x (Cauchy)
  () => {
    const k = ri(2, 9);
    return Q(
      `Với x > 0, tìm giá trị nhỏ nhất của biểu thức P = x + ${frac(k * k, 'x')}.`,
      2 * k,
      `Áp dụng bất đẳng thức AM-GM (Cauchy): P = x + ${frac(k * k, 'x')} ≥ 2√(x·${frac(k * k, 'x')}) = 2·${k} = ${2 * k} (dấu "=" khi x = ${k}).`
    );
  },
  // 4. GTNN của tam thức bậc hai x² + bx + c
  () => {
    const h = ri(-6, 6), m = ri(-10, 15);
    const b = -2 * h, c = h * h + m;
    return Q(
      `Tìm giá trị nhỏ nhất của biểu thức A = ${poly([[1, 2], [b, 1], [c, 0]])}.`,
      m,
      `Viết lại A = (x ${h < 0 ? '+' : '−'} ${Math.abs(h)})² ${m < 0 ? '− ' + Math.abs(m) : '+ ' + m} ≥ ${fm(m)}. Dấu "=" khi x = ${fm(h)}.`
    );
  },
  // 5. Tỉ số diện tích tam giác đồng dạng
  () => {
    const k = ri(2, 4), s1 = ri(4, 15);
    return Q(
      `ΔABC có M, N trên AB, AC sao cho MN // BC và ${frac('AM', 'AB')} = ${frac(1, k)}. Biết S<sub>ΔAMN</sub> = ${s1} cm². Tính diện tích tứ giác BMNC (cm²).`,
      s1 * (k * k - 1),
      `ΔAMN ∽ ΔABC theo tỉ số ${frac(1, k)} ⇒ S<sub>ΔABC</sub> = ${k}²·${s1} = ${k * k * s1} cm². Do đó S<sub>BMNC</sub> = ${k * k * s1} − ${s1} = ${s1 * (k * k - 1)} cm².`
    );
  },
  // 6. Số nghiệm nguyên của phương trình xy + ax + by = c -> (x+b)(y+a) = c + ab
  () => {
    const p1 = pick([3, 5, 7, 11]), a = ri(1, 5), b = ri(1, 5), c = p1 - a * b;
    return Q(
      `Phương trình xy + ${a}x + ${b}y = ${fm(c)} có bao nhiêu cặp nghiệm nguyên (x; y)?`,
      4,
      `Cộng ${a * b} vào hai vế: (x + ${b})(y + ${a}) = ${p1}. Vì ${p1} là số nguyên tố nên có 4 cặp ước nguyên (±1; ±${p1}) và (±${p1}; ±1) ⇒ có <b>4</b> cặp nghiệm.`
    );
  },
  // 7. Tính tổng phân số viết theo quy luật 1/(1.2) + ... + 1/(n(n+1))
  () => {
    const n = ri(9, 49);
    return Q(
      `Tính tổng S = ${frac(1, '1·2')} + ${frac(1, '2·3')} + ${frac(1, '3·4')} + … + ${frac(1, `${n}·${n + 1}`)} (nhập phân số dạng a/b).`,
      n / (n + 1),
      `Tách ${frac(1, 'k(k+1)')} = ${frac(1, 'k')} − ${frac(1, 'k+1')}, khử liên tiếp còn 1 − ${frac(1, n + 1)} = ${frac(n, n + 1)}.`
    );
  },
  // 8. Tổ hợp bắt tay / đường chéo đa giác lồi
  () => {
    const n = ri(6, 15), diag = (n * (n - 3)) / 2;
    return Q(
      `Một đa giác lồi có ${n} cạnh có tất cả bao nhiêu đường chéo?`,
      diag,
      `Số đường chéo của đa giác lồi n cạnh là ${frac('n(n − 3)', 2)} = ${frac(`${n}·(${n} − 3)`, 2)} = ${diag}.`
    );
  },
  // 9. Nguyên lí Dirichlet
  () => {
    const boxes = pick([5, 7, 12]), per = ri(3, 6), ans = boxes * (per - 1) + 1;
    return Q(
      `Cần lấy ít nhất bao nhiêu viên bi từ một túi có ${boxes} màu khác nhau để chắc chắn có ít nhất ${per} viên bi cùng màu?`,
      ans,
      `Trường hợp xấu nhất mỗi màu lấy ${per - 1} viên: ${boxes}·${per - 1} = ${ans - 1} viên. Lấy thêm 1 viên nữa chắc chắn được ${per} viên cùng màu ⇒ ${ans} viên.`
    );
  },
  // 10. Bộ ba Pythagore nâng cao (đường cao tam giác vuông)
  () => {
    const [a, b, c] = pick(TRIPLES.slice(0, 4));
    return Q(
      `Tam giác ABC vuông tại A có AB = ${a} cm, AC = ${b} cm. Tính độ dài đường cao AH (cm, nhập phân số dạng a/b).`,
      (a * b) / c,
      `Cạnh huyền BC = √(${a}² + ${b}²) = ${c} cm. Ta có AH·BC = AB·AC ⇒ AH = ${frac(a * b, c)} cm.`
    );
  },
];

export function buildHsgArena() {
  return shuffle(HSG_GENS).slice(0, 10).map((g, idx) => ({
    ...g(),
    topic: `Câu nâng cao #${idx + 1}`,
  }));
}