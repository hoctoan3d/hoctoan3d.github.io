// Chi tiết bài Lớp 6 (6-1 đến 6-22)
import { fm, frac, gcd, lcm, ri, pick, shuffle, sq, p, fr, pfr, nz, Q, MC, sup, poly, nf, addSol } from './qkit.js';

export const LESSONS_A1 = {
  '6-1': {
    th: [
      '<b>Tập hợp</b> thường đặt tên bằng chữ cái in hoa (A, B, C…). Các phần tử viết trong dấu <code>{ }</code>, cách nhau bởi dấu <code>;</code>, mỗi phần tử chỉ viết một lần.',
      'Kí hiệu: <code>x ∈ A</code> (x thuộc A), <code>x ∉ A</code> (x không thuộc A).',
      'Hai cách cho tập hợp: <b>Liệt kê phần tử</b> (vd: A = {0; 1; 2; 3}) hoặc nêu <b>tính chất đặc trưng</b> (vd: A = {x ∈ ℕ | x &lt; 4}).',
    ],
    ex: ['Viết tập hợp M = {x ∈ ℕ | 3 ≤ x &lt; 7} bằng cách liệt kê.', 'Các số tự nhiên từ 3 đến nhỏ hơn 7 là 3, 4, 5, 6 ⇒ <b>M = {3; 4; 5; 6}</b>.'],
    err: '❌ <b>Sai:</b> Lấy cả đầu mút 7 vào M, hoặc viết lặp phần tử.<br>✅ <b>Đúng:</b> Dấu <code>&lt; 7</code> không lấy 7; dấu <code>≤ 3</code> có lấy 3.',
    mini: [
      () => { const a = ri(1, 10), b = a + ri(3, 8); return Q(`Tập hợp A = {x ∈ ℕ | ${a} ≤ x &lt; ${b}} có bao nhiêu phần tử?`, b - a, `Các phần tử từ ${a} đến ${b - 1}: có (${b - 1} − ${a}) + 1 = ${b - a} phần tử.`); },
      () => { const a = ri(2, 9); return MC(`Cho A = {1; 3; 5; 7}. Khẳng định nào đúng?`, [`3 ∈ A`, `2 ∈ A`, `3 ∉ A`, `5 ∉ A`], `Số 3 có mặt trong A nên 3 ∈ A.`); },
    ],
  },
  '6-2': {
    th: [
      'Hệ thập phân dùng 10 chữ số 0, 1, …, 9. Cứ 10 đơn vị ở một hàng bằng 1 đơn vị ở hàng liền trước bên trái.',
      'Giá trị chữ số phụ thuộc vị trí: trong số <code>abcd</code> = a·1000 + b·100 + c·10 + d.',
      '<b>Số La Mã:</b> I = 1, V = 5, X = 10; IV = 4, IX = 9. Ví dụ: XIV = 14, XXVI = 26.',
    ],
    ex: ['Tìm giá trị chữ số 5 trong số 25 408 và viết số 19 bằng số La Mã.', 'Chữ số 5 ở hàng nghìn nên có giá trị <b>5 000</b>; 19 = X + IX = <b>XIX</b>.'],
    err: '❌ <b>Sai:</b> Nhầm giá trị chữ số (5) với giá trị theo hàng (5 000); viết 19 là IXX.<br>✅ <b>Đúng:</b> Ghép hàng chục X (10) với hàng đơn vị IX (9) thành XIX.',
    mini: [
      () => { const a = ri(1, 9), b = ri(1, 9), c = ri(10, 99); return Q(`Trong số ${a}${b}0${c}, chữ số ${b} ở hàng nghìn có giá trị bằng bao nhiêu?`, b * 1000, `Chữ số ${b} đứng ở hàng nghìn nên giá trị là ${b}·1000 = ${b * 1000}.`); },
      () => { const [n, rm] = pick([[14, 'XIV'], [19, 'XIX'], [24, 'XXIV'], [29, 'XXIX']]); return Q(`Số La Mã ${rm} biểu diễn số tự nhiên nào?`, n, `${rm} = ${n}.`); },
    ],
  },
  '6-3': {
    th: [
      'Tập hợp số tự nhiên <code>ℕ = {0; 1; 2; 3; …}</code>; tập số tự nhiên khác 0 là <code>ℕ* = {1; 2; 3; …}</code>.',
      'Trên tia số nằm ngang, điểm biểu diễn số nhỏ hơn nằm <b>bên trái</b> điểm biểu diễn số lớn hơn.',
      'Mỗi số tự nhiên n có số liền sau <code>n + 1</code>; với n &gt; 0 có số liền trước <code>n − 1</code>.',
    ],
    ex: ['Tìm số tự nhiên x thỏa mãn 14 &lt; x ≤ 17.', 'Các số tự nhiên lớn hơn 14 và nhỏ hơn hoặc bằng 17 là <b>15; 16; 17</b>.'],
    err: '❌ <b>Sai:</b> Quên số 0 thuộc ℕ (viết 0 ∉ ℕ) hoặc lẫn lộn số liền trước với liền sau.<br>✅ <b>Đúng:</b> 0 ∈ ℕ nhưng 0 ∉ ℕ*. Số liền trước nhỏ hơn 1 đơn vị.',
    mini: [
      () => { const n = ri(100, 999); return Q(`Tìm số liền trước của ${n}.`, n - 1, `Số liền trước của ${n} là ${n} − 1 = ${n - 1}.`); },
      () => MC('Tập hợp nào không chứa số 0?', ['ℕ*', 'ℕ', '{x ∈ ℕ | x ≤ 5}', '{0; 1; 2}'], 'ℕ* = {1; 2; 3; …} là tập các số tự nhiên khác 0.'),
    ],
  },
  '6-4': {
    th: [
      'Phép cộng có tính chất: giao hoán <code>a + b = b + a</code>, kết hợp <code>(a + b) + c = a + (b + c)</code>, cộng với 0: <code>a + 0 = a</code>.',
      'Trong ℕ, phép trừ <code>a − b</code> chỉ thực hiện được khi <code>a ≥ b</code>.',
      'Tìm x: <code>x + a = b ⇒ x = b − a</code>; <code>x − a = b ⇒ x = b + a</code>; <code>a − x = b ⇒ x = a − b</code>.',
    ],
    ex: ['Tính nhanh 47 + 128 + 53.', '(47 + 53) + 128 = 100 + 128 = <b>228</b>.'],
    err: '❌ <b>Sai:</b> Gặp <code>25 − x = 10</code> lại tính <code>x = 25 + 10 = 35</code>.<br>✅ <b>Đúng:</b> x là số trừ nên <code>x = số bị trừ − hiệu = 25 − 10 = 15</code>.',
    mini: [
      () => { const a = ri(15, 50), x = ri(5, a - 1); return Q(`Tìm x biết ${a} − x = ${a - x}.`, x, `x là số trừ: x = ${a} − ${a - x} = ${x}.`); },
      () => { const a = ri(11, 89), c = 100 - a, b = ri(20, 90); return Q(`Tính nhanh: ${a} + ${b} + ${c}`, 100 + b, `Nhóm (${a} + ${c}) + ${b} = 100 + ${b} = ${100 + b}.`); },
    ],
  },
  '6-5': {
    th: [
      'Phép nhân có tính chất giao hoán, kết hợp và <b>phân phối đối với phép cộng</b>: <code>a·(b + c) = a·b + a·c</code>.',
      'Phép chia hết: <code>a = b·q</code> (b ≠ 0). Phép chia có dư: <code>a = b·q + r</code> với <code>0 ≤ r &lt; b</code>.',
      'Tìm thừa số: <code>x·a = b ⇒ x = b : a</code>; tìm số bị chia: <code>x : a = b ⇒ x = a·b</code>.',
    ],
    ex: ['Tính nhanh 37·64 + 37·36.', '37·(64 + 36) = 37·100 = <b>3 700</b>.'],
    err: '❌ <b>Sai:</b> Để số dư r lớn hơn hoặc bằng số chia b; quên đặt thừa số chung khi tính nhanh.<br>✅ <b>Đúng:</b> Số dư luôn phải thỏa mãn <code>0 ≤ r &lt; b</code>.',
    mini: [
      () => { const a = ri(12, 45), x = ri(11, 89); return Q(`Tính nhanh ${a}·${x} + ${a}·${100 - x}.`, a * 100, `Đặt ${a} làm thừa số chung: ${a}·(${x} + ${100 - x}) = ${a}·100 = ${a * 100}.`); },
      () => { const b = ri(4, 12), q = ri(5, 20), r = ri(1, b - 1); return Q(`Chia ${b * q + r} cho ${b}. Số dư là bao nhiêu?`, r, `${b * q + r} = ${b}·${q} + ${r}, số dư là ${r}.`); },
    ],
  },
  '6-6': {
    th: [
      `<code>a${sup('n')} = a·a·…·a</code> (n thừa số a). a là <b>cơ số</b>, n là <b>số mũ</b>. Quy ước <code>a${sup(0)} = 1</code> (a ≠ 0).`,
      `Nhân hai lũy thừa cùng cơ số: <code>a${sup('m')}·a${sup('n')} = a${sup('m+n')}</code>.`,
      `Chia hai lũy thừa cùng cơ số: <code>a${sup('m')} : a${sup('n')} = a${sup('m−n')}</code> (a ≠ 0, m ≥ n).`,
    ],
    ex: ['Viết gọn 5⁴·5³ : 5² dưới dạng một lũy thừa.', '5⁴⁺³⁻² = <b>5⁵</b>.'],
    err: '❌ <b>Sai:</b> Tính <code>2³ = 2·3 = 6</code> hoặc nhân số mũ <code>5⁴·5³ = 5¹²</code>.<br>✅ <b>Đúng:</b> <code>2³ = 2·2·2 = 8</code>; nhân cùng cơ số thì <b>cộng</b> số mũ: 5⁴⁺³ = 5⁷.',
    mini: [
      () => { const a = pick([2, 3, 4, 5]), e = ri(2, 4); return Q(`Tính ${a}${sup(e)}.`, a ** e, `${a}${sup(e)} = ${Array(e).fill(a).join('·')} = ${a ** e}.`); },
      () => { const a = pick([2, 3, 5, 7]), m = ri(4, 9), n = ri(1, m - 1); return Q(`Kết quả ${a}${sup(m)} : ${a}${sup(n)} = ${a}${sup('?')}. Nhập số mũ.`, m - n, `Chia hai lũy thừa cùng cơ số: ${m} − ${n} = ${m - n}.`); },
    ],
  },
  '6-7': {
    th: [
      'Biểu thức <b>không có ngoặc</b>: Lũy thừa → Nhân, chia (từ trái sang phải) → Cộng, trừ (từ trái sang phải).',
      'Biểu thức <b>có ngoặc</b>: làm trong ngoặc tròn <code>( )</code> → ngoặc vuông <code>[ ]</code> → ngoặc nhọn <code>{ }</code>.',
    ],
    ex: ['Tính 24 : 2·3 + 2³.', '24 : 2·3 + 8 = 12·3 + 8 = 36 + 8 = <b>44</b>.'],
    err: '❌ <b>Sai:</b> Làm <code>2·3 = 6</code> trước trong <code>24 : 2·3</code> (ra 4), hoặc cộng trước nhân.<br>✅ <b>Đúng:</b> Nhân và chia cùng ưu tiên nên làm từ trái sang phải: <code>24 : 2 = 12</code> rồi <code>12·3 = 36</code>.',
    mini: [
      () => { const a = ri(2, 6) * 2, b = ri(2, 5); return Q(`Tính: ${a * 2} : 2·${b}`, a * 2 / 2 * b, `Chia rồi nhân từ trái sang phải: ${a}·${b} = ${a * b}.`); },
      () => { const a = ri(2, 8), b = ri(2, 4); return Q(`Tính: ${a} + 2·${b}²`, a + 2 * b * b, `Lũy thừa trước (${b}² = ${b * b}), rồi nhân 2·${b * b} = ${2 * b * b}, cộng ${a} được ${a + 2 * b * b}.`); },
    ],
  },
  '6-8': {
    th: [
      '<code>a ⋮ b</code> (a chia hết cho b, b ≠ 0) nếu có k ∈ ℕ sao cho <code>a = b·k</code>. Khi đó b là <b>ước</b> của a, a là <b>bội</b> của b.',
      'Tính chất chia hết của tổng: nếu <code>a ⋮ m</code> và <code>b ⋮ m</code> thì <code>(a + b) ⋮ m</code> và <code>(a − b) ⋮ m</code>.',
      'Nếu chỉ có một số hạng không chia hết cho m còn các số hạng khác đều chia hết cho m thì tổng không chia hết cho m.',
    ],
    ex: ['Tổng 45 + 18 + 14 có chia hết cho 9 không?', '45 ⋮ 9, 18 ⋮ 9 nhưng 14 không chia hết cho 9 ⇒ Tổng <b>không chia hết cho 9</b>.'],
    err: '❌ <b>Sai:</b> Thấy có một số không chia hết vẫn kết luận tổng chia hết; hoặc nhầm "ước" với "bội".<br>✅ <b>Đúng:</b> Ước là số chia (nhỏ hơn hoặc bằng số đã cho), bội là số bị chia.',
    mini: [
      () => { const n = pick([12, 16, 18, 20, 24]); let c = 0; for (let d = 1; d <= n; d++) if (n % d === 0) c++; return Q(`Tập hợp Ư(${n}) có bao nhiêu phần tử?`, c, `Liệt kê các ước của ${n}: có ${c} ước.`); },
      () => { const m = pick([3, 4, 5]), a = m * ri(4, 12), b = m * ri(3, 10) + 1; return MC(`Tổng ${a} + ${b} có chia hết cho ${m} không?`, ['Không', 'Có'], `${a} ⋮ ${m} nhưng ${b} không chia hết cho ${m}.`); },
    ],
  },
  '6-9': {
    th: [
      'Chia hết cho <b>2</b>: chữ số tận cùng chẵn (0, 2, 4, 6, 8). Chia hết cho <b>5</b>: tận cùng là 0 hoặc 5.',
      'Chia hết cho <b>3</b>: tổng các chữ số chia hết cho 3. Chia hết cho <b>9</b>: tổng các chữ số chia hết cho 9.',
      'Số chia hết cho 9 luôn chia hết cho 3; ngược lại số chia hết cho 3 chưa chắc chia hết cho 9.',
    ],
    ex: ['Tìm chữ số * để số 2*5 chia hết cho 9.', 'Tổng các chữ số: 2 + * + 5 = 7 + *. Để chia hết cho 9 thì * = <b>2</b>.'],
    err: '❌ <b>Sai:</b> Xét chữ số tận cùng cho 3 và 9 (vd: thấy số 13 tận cùng 3 tưởng chia hết cho 3).<br>✅ <b>Đúng:</b> Với 3 và 9 phải cộng <b>tổng các chữ số</b>.',
    mini: [
      () => { const a = ri(1, 7), b = ri(0, 8), s = a + b, d = (9 - (s % 9)) % 9; return Q(`Tìm chữ số * (từ 0 đến 8) để số ${a}*${b} chia hết cho 9.`, d, `Tổng chữ số = ${a} + ${b} + * = ${s} + *. Để chia hết cho 9 cần * = ${d}.`); },
      () => MC('Số nào chia hết cho cả 2 và 5?', ['340', '345', '342', '349'], 'Chia hết cho cả 2 và 5 khi tận cùng là 0.'),
    ],
  },
  '6-10': {
    th: [
      '<b>Số nguyên tố</b> là số tự nhiên &gt; 1 chỉ có hai ước là 1 và chính nó (2, 3, 5, 7, 11, 13, 17, 19…).',
      '<b>Hợp số</b> là số tự nhiên &gt; 1 có nhiều hơn hai ước. Số 0 và số 1 không phải số nguyên tố cũng không phải hợp số.',
      'Số 2 là số nguyên tố chẵn duy nhất. Phân tích ra thừa số nguyên tố bằng chia cột hoặc sơ đồ cây.',
    ],
    ex: ['Phân tích 60 ra thừa số nguyên tố.', '60 = 2·30 = 2·2·15 = <b>2²·3·5</b>.'],
    err: '❌ <b>Sai:</b> Cho rằng số 1 là số nguyên tố, hoặc phân tích dừng ở thừa số chưa nguyên tố (vd: 60 = 4·15).<br>✅ <b>Đúng:</b> Mọi thừa số trong kết quả phải là số nguyên tố.',
    mini: [
      () => MC('Số nào sau đây là số nguyên tố?', ['17', '1', '15', '21'], '17 chỉ chia hết cho 1 và 17 (1 không phải số nguyên tố).'),
      () => { const a = pick([2, 3]), b = pick([5, 7]), n = a * a * b; return Q(`Phân tích ${n} = ${a}<sup>x</sup>·${b}. Tìm x.`, 2, `${n} = ${a * a}·${b} = ${a}²·${b} ⇒ x = 2.`); },
    ],
  },
  '6-11': {
    th: [
      '<b>ƯCLN(a, b)</b> là số lớn nhất trong tập hợp các ước chung của a và b.',
      'Quy tắc: Phân tích ra TSNT → chọn các thừa số nguyên tố <b>chung</b> → lấy với <b>số mũ nhỏ nhất</b> → nhân lại.',
      'Nếu ƯCLN(a, b) = 1 thì a, b là hai số <b>nguyên tố cùng nhau</b>.',
    ],
    ex: ['Tìm ƯCLN(24, 36).', '24 = 2³·3; 36 = 2²·3² ⇒ ƯCLN = 2²·3 = <b>12</b>.'],
    err: '❌ <b>Sai:</b> Lấy cả thừa số riêng hoặc lấy số mũ lớn nhất khi tìm ƯCLN.<br>✅ <b>Đúng:</b> ƯCLN chỉ lấy thừa số <b>chung</b> với số mũ <b>nhỏ nhất</b>.',
    mini: [
      () => { const g = ri(3, 9); return Q(`Tìm ƯCLN(${g * 2}, ${g * 3}).`, g, `${g * 2} = ${g}·2; ${g * 3} = ${g}·3 (2 và 3 nguyên tố cùng nhau) ⇒ ƯCLN = ${g}.`); },
      () => MC('Cặp số nào nguyên tố cùng nhau?', ['8 và 15', '6 và 9', '10 và 15', '12 và 18'], 'ƯCLN(8, 15) = 1.'),
    ],
  },
  '6-12': {
    th: [
      '<b>BCNN(a, b)</b> là số nhỏ nhất khác 0 trong tập hợp bội chung của a và b.',
      'Quy tắc: Phân tích ra TSNT → chọn các thừa số nguyên tố <b>chung và riêng</b> → lấy với <b>số mũ lớn nhất</b> → nhân lại.',
      'Ứng dụng: Tìm mẫu chung nhỏ nhất khi quy đồng nhiều phân số. Ngoài ra: <code>ƯCLN(a, b)·BCNN(a, b) = a·b</code>.',
    ],
    ex: ['Tìm BCNN(12, 15).', '12 = 2²·3; 15 = 3·5 ⇒ BCNN = 2²·3·5 = <b>60</b>.'],
    err: '❌ <b>Sai:</b> Bỏ sót thừa số riêng (chỉ lấy thừa số chung như ƯCLN).<br>✅ <b>Đúng:</b> BCNN phải lấy <b>tất cả thừa số chung và riêng</b> với số mũ lớn nhất.',
    mini: [
      () => { const a = pick([4, 6, 8]), b = pick([9, 10, 15]); return Q(`Tìm BCNN(${a}, ${b}).`, lcm(a, b), `BCNN(${a}, ${b}) = ${lcm(a, b)}.`); },
      () => { const u = ri(2, 6), bc = u * 6; return Q(`Biết ƯCLN(a, b) = ${u} và BCNN(a, b) = ${bc}. Tính tích a·b.`, u * bc, `a·b = ƯCLN·BCNN = ${u}·${bc} = ${u * bc}.`); },
    ],
  },
  '6-13': {
    th: [
      'Tập hợp số nguyên: <code>ℤ = {…; −3; −2; −1; 0; 1; 2; 3; …}</code>.',
      'Số đối của a là <code>−a</code>. Trên trục số nằm ngang, số bên trái nhỏ hơn số bên phải.',
      'So sánh hai số âm: số nào có phần số tự nhiên lớn hơn thì <b>nhỏ hơn</b> (vd: <code>−10 &lt; −3</code>).',
    ],
    ex: ['Sắp xếp tăng dần: 4; −7; 0; −2.', 'Số âm càng xa 0 càng nhỏ: <b>−7 &lt; −2 &lt; 0 &lt; 4</b>.'],
    err: '❌ <b>Sai:</b> Nghĩ rằng <code>−7 &gt; −2</code> vì 7 &gt; 2.<br>✅ <b>Đúng:</b> Với hai số âm, phần số tự nhiên lớn hơn thì số đó nằm bên trái hơn ⇒ nhỏ hơn.',
    mini: [
      () => { const a = ri(5, 20), b = ri(1, a - 1); return MC(`So sánh −${a} và −${b}:`, [`−${a} < −${b}`, `−${a} > −${b}`, `−${a} = −${b}`], `Trên trục số, −${a} nằm bên trái −${b} nên −${a} < −${b}.`); },
      () => { const a = ri(2, 15); return Q(`Tìm số đối của −${a}.`, a, `Số đối của −${a} là ${a}.`); },
    ],
  },
  '6-14': {
    th: [
      '<b>Cộng cùng dấu:</b> Cộng hai phần số tự nhiên rồi đặt dấu chung trước kết quả.',
      '<b>Cộng khác dấu:</b> Lấy phần số tự nhiên lớn trừ phần nhỏ, đặt dấu của số có phần số tự nhiên lớn hơn. Hai số đối nhau có tổng bằng 0.',
      '<b>Phép trừ:</b> <code>a − b = a + (−b)</code> (cộng với số đối của b).',
    ],
    ex: ['Tính (−15) + 8 và 5 − 12.', '(−15) + 8 = −(15 − 8) = <b>−7</b>; 5 − 12 = 5 + (−12) = <b>−7</b>.'],
    err: '❌ <b>Sai:</b> Quên đổi dấu khi tính <code>4 − (−6)</code> (ra −2 thay vì 10).<br>✅ <b>Đúng:</b> <code>4 − (−6) = 4 + 6 = 10</code>.',
    mini: [
      () => { const a = ri(3, 15), b = ri(3, 15); return Q(`Tính: ${a} − (−${b})`, a + b, `${a} − (−${b}) = ${a} + ${b} = ${a + b}.`); },
      () => { const a = -ri(10, 30), b = ri(2, 9); return Q(`Tính: (${a}) + ${b}`, a + b, `Khác dấu: lấy ${-a} − ${b} = ${-a - b}, giữ dấu âm ⇒ ${a + b}.`); },
    ],
  },
  '6-15': {
    th: [
      'Bỏ dấu ngoặc có dấu <b>"+"</b> đằng trước: <b>giữ nguyên</b> dấu mọi số hạng trong ngoặc.',
      'Bỏ dấu ngoặc có dấu <b>"−"</b> đằng trước: <b>đổi dấu</b> tất cả các số hạng trong ngoặc (dương thành âm, âm thành dương).',
      'Kĩ thuật tính nhanh: nhóm các số đối nhau hoặc có tổng tròn chục, tròn trăm.',
    ],
    ex: ['Tính 45 − (45 − 17).', 'Bỏ ngoặc có dấu "−": 45 − 45 + 17 = 0 + 17 = <b>17</b>.'],
    err: '❌ <b>Sai:</b> Khi bỏ ngoặc <code>−(a − b)</code> chỉ đổi dấu a thành <code>−a − b</code> mà quên đổi dấu b.<br>✅ <b>Đúng:</b> Đổi dấu toàn bộ trong ngoặc: <code>−(a − b) = −a + b</code>.',
    mini: [
      () => { const a = ri(20, 60), b = ri(5, 25); return Q(`Tính nhanh: ${a} − (${a} − ${b})`, b, `Bỏ ngoặc có dấu "−": ${a} − ${a} + ${b} = ${b}.`); },
      () => { const a = ri(10, 30), b = ri(10, 30); return Q(`Tính: −(${a} + ${b}) + ${a}`, -b, `−${a} − ${b} + ${a} = −${b}.`); },
    ],
  },
  '6-16': {
    th: [
      '<b>Nhân hai số cùng dấu:</b> tích mang dấu <b>dương (+)</b>.',
      '<b>Nhân hai số khác dấu:</b> tích mang dấu <b>âm (−)</b>.',
      'Trong tích các số khác 0: số thừa số âm <b>chẵn</b> → tích dương; số thừa số âm <b>lẻ</b> → tích âm.',
    ],
    ex: ['Tính (−4)·(−5)·(−2).', 'Có 3 thừa số âm (số lẻ) ⇒ tích âm: −(4·5·2) = <b>−40</b>.'],
    err: '❌ <b>Sai:</b> Nghĩ rằng <code>(−3)·(−4) = −12</code> (lẫn với cộng hai số âm).<br>✅ <b>Đúng:</b> Âm nhân âm bằng dương: <code>(−3)·(−4) = +12</code>.',
    mini: [
      () => { const a = -ri(2, 12), b = -ri(2, 12); return Q(`Tính: (${a})·(${b})`, a * b, `Hai số cùng dấu âm nên tích dương: ${a * b}.`); },
      () => { const a = -ri(2, 6), b = ri(2, 9); return Q(`Tính: (${a})·${b}`, a * b, `Khác dấu nên tích âm: ${a * b}.`); },
    ],
  },
  '6-17': {
    th: [
      'Phép chia hết trong ℤ: <code>a ⋮ b</code> (b ≠ 0) nếu có q ∈ ℤ sao cho <code>a = b·q</code>.',
      'Quy tắc dấu phép chia giống phép nhân: cùng dấu kết quả dương, khác dấu kết quả âm.',
      'Ước của một số nguyên gồm cả ước dương và ước âm: ví dụ <code>Ư(6) = {±1; ±2; ±3; ±6}</code>.',
    ],
    ex: ['Tính (−48) : (−6) và liệt kê Ư(4).', '(−48) : (−6) = <b>8</b>; Ư(4) = <b>{±1; ±2; ±4}</b>.'],
    err: '❌ <b>Sai:</b> Quên các ước âm khi tìm ước của số nguyên.<br>✅ <b>Đúng:</b> Mỗi ước tự nhiên d luôn đi kèm một ước âm −d.',
    mini: [
      () => { const b = -ri(2, 9), q = ri(2, 12); return Q(`Tính: (${b * q}) : (${b})`, q, `Cùng dấu âm nên thương dương: ${q}.`); },
      () => { const n = pick([4, 9, 25]); return Q(`Số ${n} có tất cả bao nhiêu ước nguyên (cả âm và dương)?`, 6, `${n} có 3 ước tự nhiên (1, ${Math.sqrt(n)}, ${n}) ⇒ có 3·2 = 6 ước nguyên.`); },
    ],
  },
  '6-18': {
    th: [
      '<b>Tam giác đều:</b> 3 cạnh bằng nhau, 3 góc bằng nhau (mỗi góc 60°).',
      '<b>Hình vuông:</b> 4 cạnh bằng nhau, 4 góc vuông (90°), 2 đường chéo bằng nhau và vuông góc.',
      '<b>Lục giác đều:</b> 6 cạnh bằng nhau, 6 góc bằng nhau (120°), 3 đường chéo chính bằng nhau; ghép từ 6 tam giác đều.',
    ],
    ex: ['Một hình lục giác đều cạnh 5 cm có chu vi bao nhiêu?', 'Lục giác đều có 6 cạnh bằng nhau: C = 6·5 = <b>30 cm</b>.'],
    err: '❌ <b>Sai:</b> Nhầm đường chéo chính với cạnh của lục giác đều.<br>✅ <b>Đúng:</b> Đường chéo chính của lục giác đều bằng 2 lần cạnh (2a).',
    mini: [
      () => { const a = ri(3, 12); return Q(`Tam giác đều cạnh ${a} cm có chu vi bao nhiêu cm?`, 3 * a, `C = 3·${a} = ${3 * a} cm.`); },
      () => MC('Lục giác đều ghép được từ mấy tam giác đều?', ['6', '4', '3', '8'], 'Lục giác đều gồm 6 tam giác đều chung đỉnh ở tâm.'),
    ],
  },
  '6-19': {
    th: [
      '<b>Hình chữ nhật:</b> 4 góc vuông, các cạnh đối song song và bằng nhau, 2 đường chéo bằng nhau.',
      '<b>Hình thoi:</b> 4 cạnh bằng nhau, các cạnh đối song song, 2 đường chéo <b>vuông góc</b> với nhau.',
      '<b>Hình bình hành:</b> Các cạnh đối song song và bằng nhau, các góc đối bằng nhau. <b>Hình thang cân:</b> 2 đáy song song, 2 cạnh bên bằng nhau, 2 đường chéo bằng nhau.',
    ],
    ex: ['Hình bình hành ABCD có cạnh AB = 7 cm, BC = 4 cm. Tính chu vi.', 'C = 2·(7 + 4) = <b>22 cm</b>.'],
    err: '❌ <b>Sai:</b> Nghĩ hai đường chéo hình thoi hoặc hình bình hành bằng nhau.<br>✅ <b>Đúng:</b> Hình thoi có 2 đường chéo <b>vuông góc</b> (chỉ bằng nhau khi nó là hình vuông).',
    mini: [
      () => MC('Tứ giác nào có bốn cạnh bằng nhau và hai đường chéo vuông góc?', ['Hình thoi', 'Hình chữ nhật', 'Hình bình hành', 'Hình thang cân'], 'Đây là tính chất đặc trưng của hình thoi.'),
      () => { const a = ri(5, 14), b = ri(3, a - 1); return Q(`Hình thang cân có hai cạnh bên, một cạnh dài ${b} cm. Cạnh bên còn lại dài bao nhiêu cm?`, b, `Hai cạnh bên của hình thang cân bằng nhau: ${b} cm.`); },
    ],
  },
  '6-20': {
    th: [
      'Hình chữ nhật: <code>C = 2(a + b)</code>, <code>S = a·b</code>. Hình vuông: <code>C = 4a</code>, <code>S = a²</code>.',
      'Hình bình hành: <code>S = a·h</code> (h là chiều cao ứng với đáy a). Hình thoi: <code>S = ½·d₁·d₂</code>.',
      'Hình thang: <code>S = ½·(a + b)·h</code>.',
    ],
    ex: ['Hình thoi có hai đường chéo 10 cm và 6 cm. Tính diện tích.', 'S = ½·10·6 = <b>30 cm²</b>.'],
    err: '❌ <b>Sai:</b> Quên chia 2 khi tính diện tích hình thoi hoặc hình thang; hoặc dùng cạnh bên thay cho chiều cao hình bình hành.<br>✅ <b>Đúng:</b> Luôn kiểm tra hệ số ½ và đổi về cùng đơn vị đo.',
    mini: [
      () => { const d1 = 2 * ri(3, 9), d2 = ri(3, 10); return Q(`Hình thoi có hai đường chéo ${d1} cm và ${d2} cm. Tính diện tích (cm²).`, (d1 * d2) / 2, `S = ½·${d1}·${d2} = ${(d1 * d2) / 2} cm².`); },
      () => { const a = ri(5, 12), b = ri(2, a - 1), h = 2 * ri(2, 5); return Q(`Hình thang có đáy ${a} cm, ${b} cm và chiều cao ${h} cm. Tính diện tích (cm²).`, ((a + b) * h) / 2, `S = (${a} + ${b})·${h} : 2 = ${((a + b) * h) / 2} cm².`); },
    ],
  },
  '6-21': {
    th: [
      'Đường thẳng d là <b>trục đối xứng</b> của hình nếu gấp theo d thì hai phần chồng khít lên nhau.',
      'Số trục đối xứng: Hình vuông (4), Hình chữ nhật (2), Hình thoi (2), Tam giác đều (3), Lục giác đều (6), Hình thang cân (1), Hình tròn (vô số).',
    ],
    ex: ['Hình chữ nhật có mấy trục đối xứng?', 'Có <b>2</b> trục đối xứng (hai đường thẳng đi qua trung điểm hai cạnh đối diện).'],
    err: '❌ <b>Sai:</b> Nghĩ đường chéo hình chữ nhật (không phải hình vuông) là trục đối xứng.<br>✅ <b>Đúng:</b> Gấp hình chữ nhật theo đường chéo hai nửa không trùng nhau; chỉ hình vuông và hình thoi mới có đường chéo là trục đối xứng.',
    mini: [
      () => MC('Hình nào KHÔNG có trục đối xứng?', ['Hình bình hành', 'Hình thang cân', 'Hình thoi', 'Tam giác đều'], 'Hình bình hành nói chung không có trục đối xứng.'),
      () => { const [s, ax] = pick([['Hình vuông', 4], ['Tam giác đều', 3], ['Lục giác đều', 6]]); return Q(`${s} có bao nhiêu trục đối xứng?`, ax, `${s} có ${ax} trục đối xứng.`); },
    ],
  },
  '6-22': {
    th: [
      'Điểm O là <b>tâm đối xứng</b> của hình nếu quay hình 180° quanh O thì hình trùng với chính nó.',
      'Hình có tâm đối xứng: hình vuông, hình chữ nhật, hình thoi, hình bình hành, lục giác đều, hình tròn.',
      'Tam giác đều và hình thang cân <b>không</b> có tâm đối xứng.',
    ],
    ex: ['Tâm đối xứng của hình bình hành là điểm nào?', 'Là <b>giao điểm hai đường chéo</b> của hình bình hành đó.'],
    err: '❌ <b>Sai:</b> Nghĩ tam giác đều có tâm đối xứng vì nó rất cân đối.<br>✅ <b>Đúng:</b> Quay tam giác đều 180° quanh tâm thì đỉnh hướng lên trên sẽ quay xuống dưới, không trùng lại hình cũ.',
    mini: [
      () => MC('Hình nào sau đây có tâm đối xứng?', ['Hình bình hành', 'Tam giác đều', 'Hình thang cân', 'Tam giác vuông cân'], 'Hình bình hành có tâm đối xứng là giao điểm 2 đường chéo.'),
      () => MC('Chữ cái nào sau đây KHÔNG có tâm đối xứng?', ['A', 'H', 'N', 'S'], 'Chữ A quay 180° sẽ bị lộn ngược.'),
    ],
  },
};