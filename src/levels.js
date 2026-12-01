// Hệ thống luyện tập phân 3 cấp độ: Cơ bản (Dễ) -> Thông hiểu (Trung bình) -> Vận dụng (Khó)
import { LESSONS } from './lessons.js';
import { THI10_GENS, HSG_GENS } from './goals-data.js';
import { fm, frac, ri, pick, p, Q, poly } from './qkit.js';

export const LEVELS = [
  { lv: 1, name: 'Cấp 1 · Cơ bản', badge: 'Dễ · Lấy gốc', color: '#2bb673', desc: 'Câu hỏi nhận biết, tính trực tiếp 1 bước kèm gợi ý công thức.' },
  { lv: 2, name: 'Cấp 2 · Thông hiểu', badge: 'Trung bình · Kiểm tra', color: '#4f8cff', desc: 'Bài tập 2 bước, tìm x, áp dụng định lí chuẩn đề 15 phút / học kỳ.' },
  { lv: 3, name: 'Cấp 3 · Vận dụng cao', badge: 'Khó · Nâng cao', color: '#9b6cff', desc: 'Bài toán tổng hợp nhiều bước, bài toán ngược và tư duy nâng cao.' },
];

// Bộ sinh đề nâng cao (Cấp 3) phân bổ theo chuyên đề / mạch kiến thức
const ADV_BY_TOPIC = {
  '6-1': [HSG_GENS[0]],
  '6-2': [HSG_GENS[1]],
  '6-6': [HSG_GENS[6]],
  '7-6': [
    () => {
      const k = ri(2, 5);
      return Q(
        `Cho ${frac('x', 2)} = ${frac('y', 3)} = ${frac('z', 5)} và x + y + z = ${10 * k}. Tính giá trị của z − x.`,
        3 * k,
        `Đặt tỉ số bằng t: t = ${frac('x + y + z', '2 + 3 + 5')} = ${k} ⇒ x = ${2 * k}, z = ${5 * k} ⇒ z − x = ${3 * k}.`
      );
    },
  ],
  '8-2': [HSG_GENS[3]],
  '8-4': [HSG_GENS[4]],
  '8-6': [
    () => {
      const a = pick([2, 3, 5, 7]);
      return Q(
        `Có bao nhiêu giá trị nguyên của x để biểu thức P = ${frac(a, 'x − 1')} nhận giá trị nguyên?`,
        4,
        `Để P nguyên thì (x − 1) ∈ Ư(${a}) = {±1; ±${a}} ⇒ có <b>4</b> giá trị nguyên của x.`
      );
    },
  ],
  '8-9': [HSG_GENS[9]],
  '9-1': [THI10_GENS.lapPtChuyenDong, THI10_GENS.lapPtNangSuat, HSG_GENS[5]],
  '9-3': [THI10_GENS.rutGonCan],
  '9-4': [THI10_GENS.thucTeLuongGiac, HSG_GENS[9]],
  '9-6': [THI10_GENS.vieteNangCao, HSG_GENS[3]],
  '9-9': [
    () => {
      const n = ri(6, 12), diag = (n * (n - 3)) / 2;
      return Q(`Một đa giác đều ${n} cạnh có bao nhiêu đường chéo?`, diag, `Số đường chéo = ${frac(`${n}·(${n} − 3)`, 2)} = ${diag}.`);
    },
  ],
};

// Sinh câu hỏi vận dụng đa bước tổng quát theo mạch nếu chuyên đề chưa có hàm nâng cao riêng
function makeHardFallback(c) {
  if (c.m === 'hinh') return [HSG_GENS[4], HSG_GENS[7], HSG_GENS[9]];
  if (c.m === 'tk') return [HSG_GENS[8]];
  return [
    () => {
      const k = ri(2, 6), m = ri(3, 8);
      return Q(
        `Tìm giá trị lớn nhất của biểu thức B = ${m} − (x − ${k})².`,
        m,
        `Vì (x − ${k})² ≥ 0 nên B = ${m} − (x − ${k})² ≤ ${m}. Dấu "=" khi x = ${k}.`
      );
    },
    HSG_GENS[3],
  ];
}

export function getGeneratorsByLevel(c, lv = 1) {
  // Thu thập mini gens của các bài trong chương (nhẹ, sát nhận biết)
  const miniPool = [];
  for (let num = c.b[0]; num <= c.b[1]; num++) {
    const ls = LESSONS[`${c.g}-${num}`];
    if (ls?.mini) miniPool.push(...ls.mini);
  }
  if (lv === 1) {
    const base = miniPool.length ? miniPool : c.gen.slice(0, 2);
    // Bọc thêm gợi ý kiến thức nền cho cấp độ 1
    return base.map((fn) => () => {
      const q = fn();
      return { ...q, hint: c.tip || c.th[0] };
    });
  }
  if (lv === 2) {
    return c.gen;
  }
  // Cấp 3: dạng nâng cao của chuyên đề + dạng khó cuối danh sách của chương
  const adv = ADV_BY_TOPIC[c.id] || makeHardFallback(c);
  const hardFromChap = c.gen.slice(-2);
  return [...adv, ...hardFromChap];
}