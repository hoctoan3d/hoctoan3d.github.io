// Chi tiết từng bài Lớp 8 (1–39) và Lớp 9 (1–32): kiến thức cần nhớ, ví dụ, lỗi hay mắc và bài tập nhỏ
import { fm, frac, gcd, ri, pick, sq, p, fr, nz, Q, MC, PI, PAIR, sup, poly, mono, TRIPLES } from './qkit.js';

export const LESSONS_B = {
  // ===== LỚP 8 =====
  '8-1': {
    th: [
      '<b>Đơn thức</b> là biểu thức đại số chỉ gồm một số, một biến hoặc tích giữa các số và các biến.',
      '<b>Bậc của đơn thức</b> (hệ số ≠ 0) là tổng số mũ của tất cả các biến trong đơn thức thu gọn.',
      '<b>Đơn thức đồng dạng</b> có hệ số ≠ 0 và cùng phần biến. Cộng, trừ bằng cách cộng, trừ hệ số, giữ nguyên phần biến.',
    ],
    ex: ['Thu gọn và tìm bậc của A = 2x²y·(−3xy³).', 'A = −6·(x²·x)·(y·y³) = <b>−6x³y⁴</b>; bậc 3 + 4 = <b>7</b>.'],
    err: '❌ <b>Sai:</b> Quên cộng số mũ 1 của biến (vd: bậc của <code>x²y</code> lại ghi là 2).<br>✅ <b>Đúng:</b> Biến không ghi số mũ tức là mũ 1: bậc của <code>x²y¹</code> là 2 + 1 = 3.',
    mini: [
      () => { const c = nz(-8, 8), m = ri(1, 5), n = ri(1, 5); return Q(`Tìm bậc của đơn thức ${mono(c, 'x', m, true)}y${n === 1 ? '' : sup(n)}.`, m + n, `Tổng số mũ: ${m} + ${n} = ${m + n}.`); },
      () => { const a = ri(2, 7), b = ri(2, 7); return Q(`Thu gọn ${a}x²y + ${b}x²y = kx²y. Tìm k.`, a + b, `Cộng hệ số: ${a} + ${b} = ${a + b}.`); },
    ],
  },
  '8-2': {
    th: [
      '<b>Đa thức</b> là tổng của những đơn thức; mỗi đơn thức là một hạng tử.',
      'Thu gọn đa thức bằng cách nhóm các hạng tử đồng dạng rồi cộng trừ hệ số. Bậc của đa thức thu gọn là bậc cao nhất trong các hạng tử.',
    ],
    ex: ['Tìm bậc của P = x³y − 2xy + 5 − x³y.', 'Thu gọn: P = −2xy + 5 ⇒ bậc của P là 1 + 1 = <b>2</b>.'],
    err: '❌ <b>Sai:</b> Thấy <code>x³y</code> có bậc 4 liền kết luận bậc đa thức là 4 mà chưa thu gọn <code>x³y − x³y = 0</code>.<br>✅ <b>Đúng:</b> Phải thu gọn hết các hạng tử đồng dạng trước khi đọc bậc.',
    mini: [
      () => { const x = ri(-2, 3), y = ri(-2, 3); return Q(`Tính giá trị đa thức A = x² + 2y − 1 tại x = ${fm(x)}, y = ${fm(y)}.`, x * x + 2 * y - 1, `A = ${p(x)}² + 2·${p(y)} − 1 = ${x * x + 2 * y - 1}.`); },
      () => Q('Tìm bậc của đa thức P = 3x²y − 3x²y + 4xy² + 1.', 3, 'Sau khi thu gọn còn 4xy² + 1, hạng tử cao nhất có bậc 1 + 2 = 3.'),
    ],
  },
  '8-3': {
    th: [
      'Cộng hai đa thức: viết nối tiếp rồi thu gọn các hạng tử đồng dạng.',
      'Trừ hai đa thức: <code>A − B = A + (−B)</code> (đặt B trong ngoặc rồi đổi dấu <b>tất cả</b> hạng tử của B).',
    ],
    ex: ['Cho A = 2x² − 3x, B = x² + 5x. Tính A − B.', '2x² − 3x − x² − 5x = <b>x² − 8x</b>.'],
    err: '❌ <b>Sai:</b> Viết <code>A − B = 2x² − 3x − x² + 5x</code> (quên đổi dấu +5x thành −5x).<br>✅ <b>Đúng:</b> Luôn bỏ ngoặc có dấu "−" bằng cách đổi dấu từng hạng tử bên trong.',
    mini: [
      () => { const a = ri(3, 8), b = ri(1, 5); return Q(`Cho A = ${a}x² − 2x và B = ${b}x² + 3x. Hệ số của x² trong A − B là bao nhiêu?`, a - b, `${a}x² − ${b}x² = ${a - b}x².`); },
      () => { const a = ri(2, 6), b = ri(2, 6); return Q(`Tìm hệ số của xy trong tổng (3xy + ${a}) + (${b}xy − 1).`, 3 + b, `3xy + ${b}xy = ${3 + b}xy.`); },
    ],
  },
  '8-4': {
    th: [
      'Nhân đơn thức với đa thức: <code>A(B + C) = AB + AC</code>.',
      'Nhân đa thức với đa thức: <code>(A + B)(C + D) = AC + AD + BC + BD</code> rồi thu gọn.',
    ],
    ex: ['Khai triển (2x − 1)(x + 3).', '2x² + 6x − x − 3 = <b>2x² + 5x − 3</b>.'],
    err: '❌ <b>Sai:</b> Nhân thiếu hạng tử hoặc quên nhân dấu âm <code>(−1)·(−3)</code>.<br>✅ <b>Đúng:</b> Kiểm đếm đủ số tích (2 hạng tử × 2 hạng tử = 4 tích) trước khi thu gọn.',
    mini: [
      () => { const a = ri(2, 4), b = ri(1, 5); return Q(`Khai triển (${a}x − 1)(x + ${b}) = ${a}x² + kx − ${b}. Tìm k.`, a * b - 1, `k = ${a}·${b} − 1 = ${a * b - 1}.`); },
      () => { const a = ri(2, 6); return Q(`Rút gọn x(x + ${a}) − x² = mx. Tìm m.`, a, `x² + ${a}x − x² = ${a}x.`); },
    ],
  },
  '8-5': {
    th: [
      'Đơn thức A chia hết cho đơn thức B (B ≠ 0) khi mọi biến của B đều có mặt trong A với số mũ <b>không lớn hơn</b> số mũ trong A.',
      'Chia đa thức cho đơn thức: chia <b>từng hạng tử</b> của đa thức cho đơn thức đó rồi cộng kết quả.',
    ],
    ex: ['Tính (6x³y² − 4x²y) : (2xy).', '6x³y² : 2xy − 4x²y : 2xy = <b>3x²y − 2x</b>.'],
    err: '❌ <b>Sai:</b> Chỉ chia hạng tử đầu cho đơn thức rồi giữ nguyên hạng tử sau.<br>✅ <b>Đúng:</b> Phải chia mọi hạng tử trong đa thức cho đơn thức chia.',
    mini: [
      () => { const k = ri(2, 6); return Q(`( ${k * 3}x⁴y² − ${k * 2}x²y ) : (${k}xy) có hệ số của x³y là bao nhiêu?`, 3, `${k * 3} : ${k} = 3.`); },
      () => MC('Đơn thức nào chia hết cho 2x²y?', ['6x³y²', '4xy²', '8x²', '10x³'], 'Cần chứa cả x (mũ ≥ 2) và y (mũ ≥ 1).'),
    ],
  },
  '8-6': {
    th: [
      '<b>Hiệu hai bình phương:</b> <code>A² − B² = (A − B)(A + B)</code>.',
      '<b>Bình phương của một tổng:</b> <code>(A + B)² = A² + 2AB + B²</code>.',
      '<b>Bình phương của một hiệu:</b> <code>(A − B)² = A² − 2AB + B²</code>.',
    ],
    ex: ['Tính nhanh 102² và 55² − 45².', '102² = (100 + 2)² = 10 000 + 400 + 4 = <b>10 404</b>.<br>55² − 45² = (55 − 45)(55 + 45) = 10·100 = <b>1 000</b>.'],
    err: '❌ <b>Sai:</b> Viết <code>(x + 3)² = x² + 9</code> (quên mất <code>2AB = 6x</code>), hoặc nhầm <code>(A − B)²</code> với <code>A² − B²</code>.<br>✅ <b>Đúng:</b> Bình phương tổng/hiệu luôn có <b>3 hạng tử</b>.',
    mini: [
      () => { const m = pick([30, 50, 100]), d = ri(1, 5); return Q(`Tính nhanh ${m + d}² − ${m - d}².`, 4 * m * d, `(${m + d} − ${m - d})(${m + d} + ${m - d}) = ${2 * d}·${2 * m} = ${4 * m * d}.`); },
      () => { const k = ri(2, 7); return Q(`Khai triển (x − ${k})² = x² + bx + ${k * k}. Tìm b.`, -2 * k, `b = −2·${k} = −${2 * k}.`); },
    ],
  },
  '8-7': {
    th: [
      '<b>Lập phương của một tổng:</b> <code>(A + B)³ = A³ + 3A²B + 3AB² + B³</code>.',
      '<b>Lập phương của một hiệu:</b> <code>(A − B)³ = A³ − 3A²B + 3AB² − B³</code>.',
    ],
    ex: ['Khai triển (x + 2)³.', 'x³ + 3·x²·2 + 3·x·4 + 8 = <b>x³ + 6x² + 12x + 8</b>.'],
    err: '❌ <b>Sai:</b> Quên hệ số 3 ở hai hạng tử giữa hoặc viết nhầm dấu ở <code>(A − B)³</code>.<br>✅ <b>Đúng:</b> Các dấu trong <code>(A − B)³</code> đan xen: <code>+ , − , + , −</code>.',
    mini: [
      () => { const k = ri(1, 4); return Q(`Khai triển (x + ${k})³. Hệ số của x² là bao nhiêu?`, 3 * k, `3·x²·${k} = ${3 * k}x².`); },
      () => { const k = ri(1, 3); return Q(`Khai triển (x − ${k})³. Hệ số tự do là bao nhiêu?`, -(k ** 3), `(−${k})³ = −${k ** 3}.`); },
    ],
  },
  '8-8': {
    th: [
      '<b>Tổng hai lập phương:</b> <code>A³ + B³ = (A + B)(A² − AB + B²)</code>.',
      '<b>Hiệu hai lập phương:</b> <code>A³ − B³ = (A − B)(A² + AB + B²)</code>.',
    ],
    ex: ['Viết x³ − 27 thành tích.', 'x³ − 3³ = <b>(x − 3)(x² + 3x + 9)</b>.'],
    err: '❌ <b>Sai:</b> Nhầm dấu trước <code>AB</code> hoặc thêm hệ số 2 vào biểu thức bậc hai (<code>A² − 2AB + B²</code>).<br>✅ <b>Đúng:</b> Trong hằng đẳng thức lập phương là bình phương thiếu: chỉ có <code>AB</code>, <b>không có số 2</b>.',
    mini: [
      () => { const k = ri(2, 5); return Q(`x³ + ${k ** 3} = (x + ${k})(x² − ax + ${k * k}). Tìm a.`, k, `A³ + B³ = (A + B)(A² − AB + B²) ⇒ a = ${k}.`); },
      () => { const k = ri(2, 4); return Q(`x³ − ${k ** 3} = (x − ${k})(x² + ax + ${k * k}). Tìm a.`, k, `A³ − B³ = (A − B)(A² + AB + B²) ⇒ a = ${k}.`); },
    ],
  },
  '8-9': {
    th: [
      '<b>Phân tích đa thức thành nhân tử</b> là biến đổi đa thức thành tích của các đa thức.',
      'Các phương pháp: (1) Đặt nhân tử chung; (2) Dùng hằng đẳng thức; (3) Nhóm hạng tử; (4) Tách hạng tử / phối hợp nhiều phương pháp.',
    ],
    ex: ['Phân tích x² − y² + 5x − 5y.', '(x − y)(x + y) + 5(x − y) = <b>(x − y)(x + y + 5)</b>.'],
    err: '❌ <b>Sai:</b> Phân tích chưa triệt để (vd: <code>3x² − 12 = 3(x² − 4)</code> rồi dừng lại).<br>✅ <b>Đúng:</b> Phải tách tiếp <code>x² − 4 = (x − 2)(x + 2)</code> thành <code>3(x − 2)(x + 2)</code>.',
    mini: [
      () => { const a = ri(2, 7); return Q(`Tìm x > 0 thỏa mãn x² − ${a * a} = 0.`, a, `(x − ${a})(x + ${a}) = 0 ⇒ x = ${a}.`); },
      () => { const a = ri(2, 6); return Q(`Phân tích 2x² + ${2 * a}x = 2x(x + m). Tìm m.`, a, `Đặt nhân tử chung 2x: 2x(x + ${a}).`); },
    ],
  },
  '8-10': {
    th: [
      '<b>Tứ giác lồi</b> luôn nằm hoàn toàn về một phía của đường thẳng chứa bất kì cạnh nào của nó.',
      '<b>Định lí:</b> Tổng số đo bốn góc của một tứ giác bằng <b>360°</b>.',
    ],
    ex: ['Tứ giác ABCD có ∠A = 85°, ∠B = 95°, ∠C = 70°. Tính ∠D.', '∠D = 360° − (85° + 95° + 70°) = <b>110°</b>.'],
    err: '❌ <b>Sai:</b> Lấy 180° trừ đi tổng 3 góc (nhầm với tam giác).<br>✅ <b>Đúng:</b> Tứ giác chia thành 2 tam giác nên tổng 4 góc bằng <code>360°</code>.',
    mini: [
      () => { const a = ri(60, 110), b = ri(60, 110), c = ri(60, 100); return Q(`Tứ giác ABCD có ∠A = ${a}°, ∠B = ${b}°, ∠C = ${c}°. Tính ∠D (độ).`, 360 - a - b - c, `360° − ${a}° − ${b}° − ${c}° = ${360 - a - b - c}°.`); },
      () => Q('Tổng bốn góc ngoài (tại 4 đỉnh) của một tứ giác bằng bao nhiêu độ?', 360, 'Tổng 4 góc ngoài cũng bằng 360°.'),
    ],
  },
  '8-11': {
    th: [
      '<b>Hình thang</b> có hai cạnh đối song song. <b>Hình thang cân</b> có hai góc kề một đáy bằng nhau.',
      'Tính chất hình thang cân: 2 cạnh bên bằng nhau, 2 đường chéo bằng nhau.',
      'Dấu hiệu: Hình thang có hai góc kề một đáy bằng nhau, hoặc hai đường chéo bằng nhau là hình thang cân.',
    ],
    ex: ['Hình thang cân ABCD (AB // CD) có ∠D = 65°. Tính ∠C và ∠A.', '∠C = ∠D = <b>65°</b>; ∠A = 180° − 65° = <b>115°</b>.'],
    err: '❌ <b>Sai:</b> Thấy tứ giác có hai cạnh bằng nhau hoặc hai đường chéo bằng nhau liền kết luận hình thang cân (quên chứng minh nó là hình thang!).<br>✅ <b>Đúng:</b> Phải có 2 cạnh đối song song (là hình thang) trước đã.',
    mini: [
      () => { const d = ri(45, 80); return Q(`Hình thang cân ABCD (AB // CD) có ∠D = ${d}°. Tính ∠A (độ).`, 180 - d, `AB // CD ⇒ ∠A + ∠D = 180° ⇒ ∠A = ${180 - d}°.`); },
      () => MC('Dấu hiệu nhận biết hình thang cân là hình thang có:', ['Hai đường chéo bằng nhau', 'Hai đường chéo vuông góc', 'Hai đáy bằng nhau', 'Hai cạnh đối bằng nhau'], 'Hình thang có hai đường chéo bằng nhau là hình thang cân.'),
    ],
  },
  '8-12': {
    th: [
      '<b>Hình bình hành:</b> Các cạnh đối song song và bằng nhau; các góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm mỗi đường.',
      '<b>Dấu hiệu (5 cách):</b> (1) Các cạnh đối song song; (2) Các cạnh đối bằng nhau; (3) Hai cạnh đối song song và bằng nhau; (4) Các góc đối bằng nhau; (5) Hai đường chéo cắt nhau tại trung điểm mỗi đường.',
    ],
    ex: ['Hình bình hành ABCD có ∠A = 110°. Tính ∠B và ∠C.', '∠C = ∠A = <b>110°</b>; ∠B = 180° − 110° = <b>70°</b>.'],
    err: '❌ <b>Sai:</b> Dùng dấu hiệu "hai cạnh đối song song, hai cạnh đối kia bằng nhau" (sai — hình thang cân cũng thỏa mãn!).<br>✅ <b>Đúng:</b> Phải là <b>cùng một cặp</b> cạnh đối vừa song song vừa bằng nhau.',
    mini: [
      () => { const a = ri(50, 130); return Q(`Hình bình hành ABCD có ∠A = ${a}°. Tính ∠C (độ).`, a, `Hai góc đối bằng nhau: ∠C = ∠A = ${a}°.`); },
      () => { const a = ri(40, 120); return Q(`Hình bình hành ABCD có ∠A = ${a}°. Tính ∠B (độ).`, 180 - a, `Hai góc kề cạnh AB bù nhau: 180° − ${a}° = ${180 - a}°.`); },
    ],
  },
  '8-13': {
    th: [
      '<b>Hình chữ nhật:</b> Tứ giác có 4 góc vuông. Hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường.',
      'Ứng dụng tam giác vuông: Đường trung tuyến ứng với cạnh huyền bằng <b>nửa cạnh huyền</b> (và ngược lại).',
    ],
    ex: ['Tam giác ABC vuông tại A, cạnh huyền BC = 10 cm, trung tuyến AM. Tính AM.', 'AM = ½·BC = <b>5 cm</b>.'],
    err: '❌ <b>Sai:</b> Quên tính chất trung tuyến ứng cạnh huyền khi tính độ dài đoạn thẳng.<br>✅ <b>Đúng:</b> Trong tam giác vuông, đường trung tuyến xuất phát từ đỉnh góc vuông luôn bằng nửa cạnh huyền.',
    mini: [
      () => { const bc = 2 * ri(4, 12); return Q(`Tam giác ABC vuông tại A có BC = ${bc} cm, AM là trung tuyến. Tính AM (cm).`, bc / 2, `AM = BC : 2 = ${bc / 2} cm.`); },
      () => MC('Hình bình hành cần thêm điều kiện gì để thành hình chữ nhật?', ['Có một góc vuông', 'Có hai cạnh kề bằng nhau', 'Hai đường chéo vuông góc', 'Có một đường phân giác'], 'Hình bình hành có 1 góc vuông (hoặc 2 đường chéo bằng nhau) là hình chữ nhật.'),
    ],
  },
  '8-14': {
    th: [
      '<b>Hình thoi:</b> 4 cạnh bằng nhau; hai đường chéo <b>vuông góc</b> và là đường phân giác các góc.',
      '<b>Hình vuông:</b> vừa là hình chữ nhật vừa là hình thoi (4 cạnh bằng nhau, 4 góc vuông, 2 đường chéo bằng nhau và vuông góc).',
    ],
    ex: ['Hình thoi có hai đường chéo 6 cm và 8 cm. Tính cạnh hình thoi.', 'Nửa hai đường chéo là 3 cm và 4 cm ⇒ cạnh = √(3² + 4²) = <b>5 cm</b>.'],
    err: '❌ <b>Sai:</b> Nghĩ hình thoi có 2 đường chéo bằng nhau.<br>✅ <b>Đúng:</b> Đường chéo hình thoi vuông góc và chia nhau tại trung điểm (chỉ bằng nhau khi góc = 90°, tức hình vuông).',
    mini: [
      () => { const d = ri(3, 9); return Q(`Hình thoi có độ dài một cạnh ${d} cm. Chu vi hình thoi bằng bao nhiêu cm?`, 4 * d, `Bốn cạnh bằng nhau: C = 4·${d} = ${4 * d} cm.`); },
      () => MC('Hình chữ nhật có hai đường chéo vuông góc với nhau là hình gì?', ['Hình vuông', 'Hình thoi thường', 'Hình bình hành', 'Hình thang cân'], 'Hình chữ nhật có hai đường chéo vuông góc là hình vuông.'),
    ],
  },
  '8-15': {
    th: [
      `<b>Định lí Thalès:</b> Nếu đường thẳng MN // BC (M ∈ AB, N ∈ AC) thì <code>${frac('AM', 'AB')} = ${frac('AN', 'AC')}</code>, <code>${frac('AM', 'MB')} = ${frac('AN', 'NC')}</code>.`,
      '<b>Hệ quả:</b> MN // BC tạo thành ΔAMN có các cạnh tỉ lệ với ΔABC: <code>AM/AB = AN/AC = MN/BC</code>.',
    ],
    ex: ['MN // BC, AM = 3 cm, MB = 6 cm, AN = 4 cm. Tính NC.', `${frac(3, 6)} = ${frac(4, 'NC')} ⇒ NC = <b>8 cm</b>.`],
    err: '❌ <b>Sai:</b> Viết sai cặp đoạn tương ứng (vd: ghép <code>AM/AB = AN/NC</code>).<br>✅ <b>Đúng:</b> Chọn đúng kiểu tương ứng ở cả hai cạnh (đoạn trên/cả cạnh, hoặc đoạn trên/đoạn dưới).',
    mini: [
      () => { const k = ri(2, 4), am = ri(2, 5), an = ri(2, 5); return Q(`MN // BC (M ∈ AB, N ∈ AC), AM = ${am} cm, AB = ${k * am} cm, AN = ${an} cm. Tính AC (cm).`, k * an, `AC = ${an}·${k} = ${k * an} cm.`); },
      () => { const k = ri(2, 4), mn = ri(2, 6); return Q(`MN // BC, AM/AB = 1/${k} và MN = ${mn} cm. Tính BC (cm).`, k * mn, `MN/BC = 1/${k} ⇒ BC = ${k}·${mn} = ${k * mn} cm.`); },
    ],
  },
  '8-16': {
    th: [
      '<b>Đường trung bình</b> của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác.',
      'Tính chất: Đường trung bình song song với cạnh thứ ba và <b>bằng nửa</b> cạnh ấy.',
    ],
    ex: ['Cho ΔABC có BC = 16 cm; D, E lần lượt là trung điểm AB, AC. Tính DE.', 'DE là đường trung bình ⇒ DE = BC : 2 = <b>8 cm</b>.'],
    err: '❌ <b>Sai:</b> Nhầm đường trung bình (nối 2 trung điểm) với đường trung tuyến (nối đỉnh với trung điểm).<br>✅ <b>Đúng:</b> Đường trung bình nối trung điểm 2 cạnh, song song và bằng ½ cạnh thứ ba.',
    mini: [
      () => { const bc = 2 * ri(4, 15); return Q(`M, N là trung điểm AB, AC với BC = ${bc} cm. Tính MN (cm).`, bc / 2, `MN = ${bc} : 2 = ${bc / 2} cm.`); },
      () => { const mn = ri(3, 12); return Q(`Đường trung bình MN của ΔABC dài ${mn} cm (MN // BC). Tính BC (cm).`, 2 * mn, `BC = 2·${mn} = ${2 * mn} cm.`); },
    ],
  },
  '8-17': {
    th: [
      `<b>Tính chất đường phân giác:</b> Nếu AD là tia phân giác trong góc A của ΔABC (D ∈ BC) thì <code>${frac('DB', 'DC')} = ${frac('AB', 'AC')}</code>.`,
    ],
    ex: ['AB = 6 cm, AC = 9 cm, AD là phân giác, DB = 4 cm. Tính DC.', `${frac(4, 'DC')} = ${frac(6, 9)} ⇒ DC = 4·9 : 6 = <b>6 cm</b>.`],
    err: '❌ <b>Sai:</b> Viết ngược tỉ số <code>DB/DC = AC/AB</code>.<br>✅ <b>Đúng:</b> Đoạn thẳng nào kề cạnh nào thì nằm cùng vị trí (DB ứng với AB, DC ứng với AC).',
    mini: [
      () => { const ab = ri(4, 8), ac = ri(4, 8), db = ab / 2, dc = ac / 2; return Q(`AD là phân giác ΔABC (D ∈ BC), AB = ${ab} cm, AC = ${ac} cm, DB = ${fm(db)} cm. Tính DC (cm).`, dc, `DC = DB·AC : AB = ${fm(dc)} cm.`); },
      () => MC('Trong ΔABC có AD là đường phân giác (D ∈ BC), tỉ lệ thức nào đúng?', ['DB/DC = AB/AC', 'DB/DC = AC/AB', 'AD/AB = DB/DC', 'AB/BC = AD/AC'], 'Đường phân giác chia cạnh đối thành hai đoạn tỉ lệ với hai cạnh kề.'),
    ],
  },
  '8-18': {
    th: [
      'Phân loại dữ liệu: Định tính (danh nghĩa / thứ bậc) và Định lượng (rời rạc / liên tục).',
      'Kiểm tra tính hợp lí: Phát hiện giá trị ngoại lai, sai đơn vị, vượt giới hạn thực tế hoặc tổng % khác 100%.',
    ],
    ex: ['Bảng % học lực: Giỏi 30%, Khá 50%, Đạt 30%. Bảng có hợp lí không?', 'Tổng = 30% + 50% + 30% = 110% ≠ 100% ⇒ <b>Không hợp lí</b>.'],
    err: '❌ <b>Sai:</b> Không cộng kiểm tra tổng tỉ lệ phần trăm hoặc tổng số học sinh trong bảng.<br>✅ <b>Đúng:</b> Tổng tỉ lệ các thành phần luôn phải bằng 100%.',
    mini: [
      () => MC('Biểu đồ quạt tròn ghi 4 phần: 40%, 30%, 25%, 15%. Dữ liệu này:', ['Không hợp lí (tổng > 100%)', 'Hợp lí', 'Thiếu số liệu'], '40 + 30 + 25 + 15 = 110% ≠ 100%.'),
      () => MC('"Số học sinh đi học muộn mỗi ngày" thuộc loại dữ liệu nào?', ['Số liệu rời rạc', 'Số liệu liên tục', 'Định tính'], 'Số học sinh là số đếm nguyên → rời rạc.'),
    ],
  },
  '8-19': {
    th: [
      'Chọn biểu đồ phù hợp: <b>Cột</b> (so sánh số lượng), <b>Cột kép</b> (so sánh 2 nhóm), <b>Quạt tròn</b> (tỉ lệ % so với toàn thể), <b>Đoạn thẳng</b> (xu hướng theo thời gian).',
    ],
    ex: ['Để biểu diễn cơ cấu (%) các loại đất nông nghiệp, chọn biểu đồ nào?', '<b>Biểu đồ hình quạt tròn</b> (vì thể hiện tỉ lệ phần trăm so với toàn thể).'],
    err: '❌ <b>Sai:</b> Dùng biểu đồ quạt tròn để biểu diễn sự thay đổi nhiệt độ qua 7 ngày.<br>✅ <b>Đúng:</b> Sự thay đổi theo thời gian phải dùng biểu đồ đoạn thẳng hoặc cột.',
    mini: [
      () => MC('Muốn biểu diễn cơ cấu (%) tỉ lệ học sinh các khối 6, 7, 8, 9 nên chọn:', ['Biểu đồ hình quạt tròn', 'Biểu đồ đoạn thẳng', 'Biểu đồ cột kép'], 'Quạt tròn thể hiện trực quan tỉ lệ từng phần trong tổng thể 100%.'),
      () => MC('So sánh điểm trung bình Toán và Văn của 4 lớp nên chọn:', ['Biểu đồ cột kép', 'Biểu đồ quạt tròn', 'Biểu đồ tranh'], 'Cột kép dùng để so sánh hai đại lượng trên cùng các đối tượng.'),
    ],
  },
  '8-20': {
    th: [
      `Mức tăng (giảm) phần trăm = <code>${frac('giá trị mới − giá trị cũ', 'giá trị cũ')}·100%</code>.`,
      'Cẩn thận với biểu đồ có trục đứng không bắt đầu từ 0 vì dễ tạo cảm giác chênh lệch lớn hơn thực tế.',
    ],
    ex: ['Số sách tăng từ 200 lên 250 cuốn. Tăng bao nhiêu phần trăm?', `${frac('250 − 200', 200)}·100% = <b>25%</b>.`],
    err: '❌ <b>Sai:</b> Lấy hiệu chia cho <b>giá trị mới</b> thay vì chia cho <b>giá trị cũ</b>.<br>✅ <b>Đúng:</b> Mức tăng/giảm phần trăm luôn chia cho giá trị ban đầu (giá trị cũ).',
    mini: [
      () => { const o = pick([50, 80, 100, 200]), p1 = pick([10, 20, 25, 50]); return Q(`Sản lượng tăng từ ${o} lên ${o + (o * p1) / 100}. Tăng bao nhiêu phần trăm?`, p1, `(${(o * p1) / 100} : ${o})·100% = ${p1}%.`); },
      () => { const a = ri(10, 25), b = ri(30, 50); return Q(`Doanh thu từ ${a} triệu tăng lên ${b} triệu. Tăng thêm bao nhiêu triệu?`, b - a, `${b} − ${a} = ${b - a} triệu.`); },
    ],
  },
  '8-21': {
    th: [
      `<b>Phân thức đại số</b> có dạng ${frac('A', 'B')} với A, B là đa thức, B khác đa thức 0.`,
      '<b>Điều kiện xác định:</b> giá trị của biến làm cho mẫu <code>B ≠ 0</code>.',
    ],
    ex: [`Tìm điều kiện xác định của ${frac('x + 1', 'x − 3')}.`, 'x − 3 ≠ 0 ⇔ <b>x ≠ 3</b>.'],
    err: '❌ <b>Sai:</b> Đặt điều kiện cả tử số khác 0 (<code>x + 1 ≠ 0</code>).<br>✅ <b>Đúng:</b> Chỉ cần mẫu khác 0; tử hoàn toàn có thể bằng 0.',
    mini: [
      () => { const a = nz(-8, 8); return Q(`Phân thức ${frac('2x', `x ${a < 0 ? '+' : '−'} ${Math.abs(a)}`)} xác định khi x ≠ ?`, a, `Mẫu ≠ 0 ⇔ x ≠ ${fm(a)}.`); },
      () => { const a = ri(1, 5); return Q(`Với giá trị nào của x thì phân thức ${frac(`x − ${a}`, 'x + 2')} bằng 0?`, a, `Tử = 0 và mẫu ≠ 0 ⇒ x = ${a}.`); },
    ],
  },
  '8-22': {
    th: [
      'Nhân (hoặc chia) cả tử và mẫu của một phân thức với cùng một đa thức khác 0 được phân thức bằng nó.',
      '<b>Rút gọn:</b> Phân tích cả tử và mẫu thành nhân tử rồi chia cho nhân tử chung.',
    ],
    ex: [`Rút gọn ${frac('x² − 9', 'x + 3')}.`, `${frac('(x − 3)(x + 3)', 'x + 3')} = <b>x − 3</b> (x ≠ −3).`],
    err: '❌ <b>Sai:</b> Rút gọn số hạng ở dạng tổng: <code>(x + 5)/5 = x</code> (sai!).<br>✅ <b>Đúng:</b> Chỉ rút gọn được khi đưa về <b>nhân tử chung (phép nhân)</b>.',
    mini: [
      () => { const a = ri(2, 7), t = ri(1, 6); return Q(`Rút gọn ${frac(`x² − ${a * a}`, `x + ${a}`)} rồi tính giá trị tại x = ${t}.`, t - a, `Bằng x − ${a}; tại x = ${t} giá trị là ${t - a}.`); },
      () => MC(`Rút gọn ${frac('6x²y', '9xy²')} được:`, [`${frac('2x', '3y')}`, `${frac('2x²', '3y')}`, `${frac('3x', '2y')}`, `${frac('2', '3')}`], 'Chia cả tử và mẫu cho 3xy.'),
    ],
  },
  '8-23': {
    th: [
      'Cùng mẫu: cộng (trừ) tử thức, giữ nguyên mẫu thức.',
      'Khác mẫu: tìm mẫu thức chung (phân tích các mẫu thành nhân tử), quy đồng rồi cộng (trừ) tử.',
    ],
    ex: [`Tính ${frac('2x', 'x − 1')} − ${frac('2', 'x − 1')}.`, `${frac('2x − 2', 'x − 1')} = ${frac('2(x − 1)', 'x − 1')} = <b>2</b> (x ≠ 1).`],
    err: '❌ <b>Sai:</b> Phép trừ phân thức quên đổi dấu toàn bộ tử thức thứ hai.<br>✅ <b>Đúng:</b> Viết <code>− (B)</code> trong ngoặc khi ghép chung tử thức.',
    mini: [
      () => { const a = ri(2, 6); return Q(`Rút gọn ${frac('x²', `x − ${a}`)} − ${frac(a * a, `x − ${a}`)} rồi tính tại x = 10.`, 10 + a, `= (x² − ${a * a})/(x − ${a}) = x + ${a}. Tại x = 10 được ${10 + a}.`); },
      () => { const a = ri(1, 5); return Q(`Tính tổng ${frac('x', 'x + 1')} + ${frac(1, 'x + 1')} (với x ≠ −1).`, 1, `(x + 1)/(x + 1) = 1.`); },
    ],
  },
  '8-24': {
    th: [
      `<b>Nhân:</b> <code>${frac('A', 'B')}·${frac('C', 'D')} = ${frac('AC', 'BD')}</code>. <b>Chia:</b> <code>${frac('A', 'B')} : ${frac('C', 'D')} = ${frac('A', 'B')}·${frac('D', 'C')}</code>.`,
      'Luôn phân tích tử và mẫu thành nhân tử để rút gọn chéo trước khi nhân.',
    ],
    ex: [`Tính ${frac('x + 2', 'x')}·${frac('x²', 'x² − 4')}.`, `${frac('(x + 2)·x²', 'x·(x − 2)(x + 2)')} = <b>${frac('x', 'x − 2')}</b>.`],
    err: '❌ <b>Sai:</b> Trong phép chia quên nghịch đảo phân thức chia.<br>✅ <b>Đúng:</b> Chia cho C/D là nhân với D/C.',
    mini: [
      () => { const t = ri(3, 8); return Q(`Rút gọn ${frac('x² − 1', 'x')}·${frac('x', 'x − 1')} rồi tính giá trị tại x = ${t}.`, t + 1, `Kết quả rút gọn là x + 1 = ${t + 1}.`); },
      () => { const a = ri(2, 6); return Q(`Tính (${frac('x', a)}) : (${frac('x', 2 * a)}) với x ≠ 0.`, 2, `${frac('x', a)}·${frac(2 * a, 'x')} = 2.`); },
    ],
  },
  '8-25': {
    th: [
      '<b>Phương trình bậc nhất một ẩn:</b> <code>ax + b = 0</code> (a ≠ 0), nghiệm duy nhất <code>x = −b/a</code>.',
      'Hai quy tắc giải: chuyển vế đổi dấu; nhân hoặc chia hai vế cho cùng một số khác 0.',
    ],
    ex: ['Giải phương trình 4x − 12 = 0.', '4x = 12 ⇔ <b>x = 3</b>.'],
    err: '❌ <b>Sai:</b> Chuyển vế quên đổi dấu hoặc giải <code>2x = 6</code> lại ra <code>x = 6 − 2 = 4</code>.<br>✅ <b>Đúng:</b> Chia hai vế cho hệ số của x: <code>x = 6 : 2 = 3</code>.',
    mini: [
      () => { const x = ri(-6, 6), a = nz(-5, 5), b = ri(-8, 8); return Q(`Giải phương trình ${poly([[a, 1], [b, 0]])} = ${fm(a * x + b)}.`, x, `${fm(a)}x = ${fm(a * x)} ⇒ x = ${fm(x)}.`); },
      () => MC('Phương trình nào là phương trình bậc nhất một ẩn?', ['3x − 5 = 0', '0x + 2 = 0', 'x² − 1 = 0', '1/x + 2 = 0'], 'Dạng ax + b = 0 với a ≠ 0.'),
    ],
  },
  '8-26': {
    th: [
      '3 bước giải bài toán bằng cách lập phương trình: (1) Chọn ẩn và đặt điều kiện cho ẩn → biểu diễn đại lượng → lập phương trình; (2) Giải phương trình; (3) Đối chiếu điều kiện và trả lời.',
    ],
    ex: ['Tổng hai số là 30, số lớn gấp đôi số bé. Tìm số bé.', 'Gọi số bé là x ⇒ x + 2x = 30 ⇒ 3x = 30 ⇒ <b>x = 10</b>.'],
    err: '❌ <b>Sai:</b> Quên đặt điều kiện cho ẩn (vd: số sản phẩm nguyên dương) hoặc giải ra ẩn x nhưng đề lại hỏi đại lượng khác.<br>✅ <b>Đúng:</b> Đọc kỹ câu hỏi cuối cùng của đề trước khi kết luận.',
    mini: [
      () => { const x = ri(6, 15); return Q(`Tuổi bố gấp 4 lần tuổi con, tổng số tuổi hai bố con là ${5 * x}. Năm nay con bao nhiêu tuổi?`, x, `x + 4x = ${5 * x} ⇒ 5x = ${5 * x} ⇒ x = ${x}.`); },
      () => { const w = ri(5, 12); return Q(`Hình chữ nhật có chiều dài gấp 3 lần chiều rộng và chu vi là ${8 * w} cm. Tính chiều rộng (cm).`, w, `Nửa chu vi = ${4 * w} = w + 3w ⇒ w = ${w} cm.`); },
    ],
  },
  '8-27': {
    th: [
      'Nếu với mỗi giá trị của x xác định được <b>duy nhất một</b> giá trị tương ứng của y thì y là <b>hàm số</b> của x, kí hiệu <code>y = f(x)</code>.',
      'Trên mặt phẳng tọa độ Oxy: điểm <code>M(x₀; y₀)</code> có hoành độ <code>x₀</code> (trục Ox), tung độ <code>y₀</code> (trục Oy).',
    ],
    ex: ['Cho f(x) = 2x − 3. Tính f(4).', 'f(4) = 2·4 − 3 = <b>5</b>.'],
    err: '❌ <b>Sai:</b> Viết ngược tọa độ thành <code>(tung độ; hoành độ)</code>.<br>✅ <b>Đúng:</b> Luôn viết <b>hoành độ trước, tung độ sau</b>: <code>(x; y)</code>.',
    mini: [
      () => { const a = ri(2, 5), b = ri(-5, 5), t = ri(-3, 4); return Q(`Cho f(x) = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}. Tính f(${fm(t)}).`, a * t + b, `f(${fm(t)}) = ${a}·${p(t)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${a * t + b}.`); },
      () => MC('Điểm M(−2; 5) có tung độ bằng:', ['5', '−2', '3', '−5'], 'Tọa độ (x; y) nên tung độ là y = 5.'),
    ],
  },
  '8-28': {
    th: [
      '<b>Hàm số bậc nhất:</b> <code>y = ax + b</code> (với <code>a ≠ 0</code>).',
      'Đồ thị là đường thẳng cắt trục tung tại <code>(0; b)</code> và cắt trục hoành tại <code>(−b/a; 0)</code>.',
    ],
    ex: ['Tìm giao điểm của y = 2x − 6 với trục hoành.', 'Cho y = 0 ⇒ 2x − 6 = 0 ⇒ x = 3. Giao điểm là <b>(3; 0)</b>.'],
    err: '❌ <b>Sai:</b> Cho x = 0 khi tìm giao điểm với trục hoành.<br>✅ <b>Đúng:</b> Cắt trục hoành (Ox) thì <code>y = 0</code>; cắt trục tung (Oy) thì <code>x = 0</code>.',
    mini: [
      () => { const x0 = nz(-5, 5), a = nz(-3, 3); return Q(`Đường thẳng y = ${poly([[a, 1], [-a * x0, 0]])} cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?`, x0, `Cho y = 0 ⇒ x = ${fm(x0)}.`); },
      () => { const b = nz(-7, 7); return Q(`Đường thẳng y = 3x ${b < 0 ? '−' : '+'} ${Math.abs(b)} cắt trục tung tại điểm có tung độ bằng bao nhiêu?`, b, `Cho x = 0 ⇒ y = ${fm(b)}.`); },
    ],
  },
  '8-29': {
    th: [
      'Trong <code>y = ax + b</code> (a ≠ 0), <code>a</code> là <b>hệ số góc</b>: a &gt; 0 tạo với Ox góc nhọn (đi lên), a &lt; 0 tạo góc tù (đi xuống).',
      'Hai đường thẳng <code>y = ax + b</code> và <code>y = a′x + b′</code>: <b>song song</b> khi <code>a = a′, b ≠ b′</code>; <b>cắt nhau</b> khi <code>a ≠ a′</code>.',
    ],
    ex: ['Tìm m để đường thẳng y = (m − 1)x + 2 song song với y = 3x − 5.', 'm − 1 = 3 ⇔ <b>m = 4</b> (thỏa b = 2 ≠ −5).'],
    err: '❌ <b>Sai:</b> Khi kiểm tra song song chỉ xét <code>a = a′</code> mà quên kiểm tra <code>b ≠ b′</code> (có thể bị trùng nhau!).<br>✅ <b>Đúng:</b> Song song cần đủ cả 2 điều kiện: <code>a = a′</code> và <code>b ≠ b′</code>.',
    mini: [
      () => { const a = nz(-4, 4); return Q(`Đường thẳng y = mx + 5 song song với y = ${a}x − 2 khi m bằng bao nhiêu?`, a, `Cùng hệ số góc: m = ${fm(a)}.`); },
      () => MC('Hệ số góc của đường thẳng y = −2x + 7 là:', ['−2', '7', '2', '−7'], 'Hệ số đứng trước x là a = −2.'),
    ],
  },
  '8-30': {
    th: [
      '<b>Kết quả thuận lợi</b> cho biến cố A là kết quả trong phép thử làm cho A xảy ra.',
    ],
    ex: ['Gieo xúc xắc, liệt kê kết quả thuận lợi cho "số chấm là số nguyên tố".', 'Các số nguyên tố từ 1 đến 6 là <b>2; 3; 5</b> (3 kết quả).'],
    err: '❌ <b>Sai:</b> Tính cả số 1 là số nguyên tố khi đếm kết quả thuận lợi.<br>✅ <b>Đúng:</b> Số 1 không phải số nguyên tố; các mặt nguyên tố là 2, 3, 5.',
    mini: [
      () => Q('Gieo 1 xúc xắc. Có bao nhiêu kết quả thuận lợi cho biến cố "số chấm chia hết cho 2"?', 3, 'Gồm các mặt 2, 4, 6 (3 kết quả).'),
      () => Q('Rút 1 thẻ từ 10 thẻ đánh số 1..10. Có bao nhiêu kết quả thuận lợi cho biến cố "số lớn hơn 7"?', 3, 'Gồm 8, 9, 10 (3 kết quả).'),
    ],
  },
  '8-31': {
    th: [
      `Khi các kết quả có thể đồng khả năng: <code>P(A) = ${frac('số kết quả thuận lợi cho A', 'tổng số kết quả có thể')}</code>.`,
      'Luôn có <code>0 ≤ P(A) ≤ 1</code>.',
    ],
    ex: ['Hộp có 3 bi đỏ, 5 bi xanh. Lấy 1 viên, tính xác suất lấy được bi đỏ.', `P = ${frac(3, '3 + 5')} = <b>${frac(3, 8)}</b>.`],
    err: '❌ <b>Sai:</b> Lấy số bi đỏ chia cho số bi xanh (3/5) thay vì chia cho tổng số bi (3/8).<br>✅ <b>Đúng:</b> Mẫu số luôn là <b>tổng số kết quả có thể</b>.',
    mini: [
      () => { const r = ri(2, 6), b = ri(2, 6); return Q(`Túi có ${r} bút đỏ và ${b} bút xanh. Lấy ngẫu nhiên 1 bút, xác suất lấy được bút đỏ là bao nhiêu (nhập a/b)?`, r / (r + b), `P = ${fr(r, r + b)}.`); },
      () => Q('Tung đồng xu cân đối 1 lần. Xác suất ra mặt sấp là bao nhiêu?', 0.5, '1/2 = 0,5.'),
    ],
  },
  '8-32': {
    th: [
      'Khi số lần thử rất lớn, <b>xác suất thực nghiệm</b> gần bằng <b>xác suất lý thuyết</b>.',
      'Ước lượng số lần biến cố A xảy ra trong N lần thử: <code>k ≈ P(A)·N</code>.',
    ],
    ex: ['Xác suất ném bóng vào rổ của An là 0,4. Ném 50 lần, ước lượng vào mấy lần?', '50·0,4 = <b>20 lần</b>.'],
    err: '❌ <b>Sai:</b> Lấy N chia cho xác suất P(A).<br>✅ <b>Đúng:</b> Số lần dự đoán = <code>P(A) × tổng số lần thử</code>.',
    mini: [
      () => { const N = pick([100, 200, 500]), p1 = pick([0.2, 0.3, 0.4]); return Q(`Xác suất sản phẩm đạt chuẩn là ${fm(p1)}. Kiểm tra ${N} sản phẩm, ước lượng có bao nhiêu sản phẩm đạt chuẩn?`, N * p1, `${N}·${fm(p1)} = ${N * p1}.`); },
      () => { const N = 100, k = ri(15, 45); return Q(`Gieo đồng xu ${N} lần thấy xuất hiện mặt ngửa ${k} lần. Xác suất thực nghiệm là bao nhiêu?`, k / N, `${k}/100 = ${fm(k / N, 2)}.`); },
    ],
  },
  '8-33': {
    th: [
      `<code>ΔA′B′C′ ∽ ΔABC</code> nếu các góc tương ứng bằng nhau và <code>${frac('A′B′', 'AB')} = ${frac('B′C′', 'BC')} = ${frac('C′A′', 'CA')} = k</code> (tỉ số đồng dạng).`,
      '<b>Định lí:</b> Đường thẳng song song với một cạnh và cắt hai cạnh còn lại tạo ra tam giác mới đồng dạng với tam giác đã cho.',
    ],
    ex: ['ΔA′B′C′ ∽ ΔABC theo tỉ số k = 3, chu vi ΔABC là 12 cm. Tính chu vi ΔA′B′C′.', 'Tỉ số chu vi bằng k: C′ = 3·12 = <b>36 cm</b>.'],
    err: '❌ <b>Sai:</b> Viết ngược tỉ số đồng dạng <code>k = AB/A′B′</code> khi đề hỏi tỉ số của ΔA′B′C′ với ΔABC.<br>✅ <b>Đúng:</b> Tam giác viết trước nằm trên tử, tam giác viết sau nằm dưới mẫu.',
    mini: [
      () => { const k = ri(2, 4), ab = ri(3, 8); return Q(`ΔA′B′C′ ∽ ΔABC theo tỉ số k = ${k}, AB = ${ab} cm. Tính A′B′ (cm).`, k * ab, `A′B′ = ${k}·${ab} = ${k * ab} cm.`); },
      () => { const k = ri(2, 4), p1 = ri(10, 20); return Q(`ΔA′B′C′ ∽ ΔABC theo tỉ số k = ${k}. Chu vi ΔABC bằng ${p1} cm, tính chu vi ΔA′B′C′ (cm).`, k * p1, `Chu vi ΔA′B′C′ = ${k}·${p1} = ${k * p1} cm.`); },
    ],
  },
  '8-34': {
    th: [
      '<b>3 trường hợp đồng dạng:</b> (1) <b>c.c.c</b> (3 cặp cạnh tỉ lệ); (2) <b>c.g.c</b> (2 cặp cạnh tỉ lệ và góc xen giữa bằng nhau); (3) <b>g.g</b> (2 cặp góc bằng nhau).',
    ],
    ex: ['ΔABC và ΔDEF có ∠A = ∠D = 50°, ∠B = ∠E = 60°. Hai tam giác có đồng dạng không?', '<b>Có</b>, theo trường hợp <b>g.g</b> (góc – góc).'],
    err: '❌ <b>Sai:</b> Xét trường hợp <b>c.g.c</b> nhưng góc bằng nhau lại không nằm xen giữa hai cạnh tỉ lệ.<br>✅ <b>Đúng:</b> Góc phải xen giữa đúng cặp cạnh đang lập tỉ lệ.',
    mini: [
      () => { const a = ri(40, 70), b = ri(40, 75); return Q(`ΔABC ∽ ΔDEF có ∠A = ${a}°, ∠B = ${b}°. Tính ∠F (độ).`, 180 - a - b, `∠F = ∠C = 180° − ${a}° − ${b}° = ${180 - a - b}°.`); },
      () => MC('Trường hợp đồng dạng nào KHÔNG cần so sánh độ dài cạnh?', ['g.g (góc – góc)', 'c.c.c', 'c.g.c', 'Cạnh huyền – cạnh góc vuông'], 'Chỉ cần 2 cặp góc tương ứng bằng nhau là đủ kết luận đồng dạng (g.g).'),
    ],
  },
  '8-35': {
    th: [
      '<b>Định lí Pythagore:</b> Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông: <code>c² = a² + b²</code>.',
      '<b>Định lí đảo:</b> Nếu tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh kia thì đó là tam giác vuông.',
    ],
    ex: ['Tam giác vuông có cạnh huyền 13 cm, một cạnh góc vuông 5 cm. Tính cạnh còn lại.', '√(13² − 5²) = √(169 − 25) = √144 = <b>12 cm</b>.'],
    err: '❌ <b>Sai:</b> Lấy cạnh huyền bình phương CỘNG cạnh góc vuông bình phương khi tìm cạnh góc vuông.<br>✅ <b>Đúng:</b> Tìm cạnh huyền → <b>cộng</b>; tìm cạnh góc vuông → lấy cạnh huyền² <b>trừ</b> cạnh kia².',
    mini: [
      () => { const [a, b, c] = pick(TRIPLES.slice(0, 4)); return Q(`Tam giác vuông có hai cạnh góc vuông ${a} cm và ${b} cm. Tính cạnh huyền (cm).`, c, `c = √(${a}² + ${b}²) = ${c} cm.`); },
      () => { const [a, b, c] = pick(TRIPLES.slice(0, 4)); return Q(`Tam giác vuông có cạnh huyền ${c} cm, một cạnh góc vuông ${a} cm. Tính cạnh còn lại (cm).`, b, `b = √(${c}² − ${a}²) = ${b} cm.`); },
    ],
  },
  '8-36': {
    th: [
      'Hai tam giác vuông đồng dạng nếu: (1) có một góc nhọn bằng nhau; (2) hai cạnh góc vuông tỉ lệ; (3) cạnh huyền và một cạnh góc vuông tỉ lệ.',
    ],
    ex: ['Hai tam giác vuông có hai cạnh góc vuông là (3; 4) và (6; 8). Có đồng dạng không?', `3/6 = 4/8 = ½ ⇒ <b>Đồng dạng</b>.`],
    err: '❌ <b>Sai:</b> Lập tỉ số cạnh góc vuông của tam giác này với cạnh huyền của tam giác kia.<br>✅ <b>Đúng:</b> Cạnh huyền phải ứng với cạnh huyền, cạnh góc vuông ứng với cạnh góc vuông.',
    mini: [
      () => { const k = ri(2, 4); return Q(`ΔABC vuông tại A đồng dạng ΔDEF vuông tại D theo tỉ số k = 1/${k}. Biết AB = 3 cm, tính DE (cm).`, 3 * k, `AB/DE = 1/${k} ⇒ DE = ${3 * k} cm.`); },
      () => MC('Hai tam giác vuông luôn đồng dạng nếu có thêm:', ['Một cặp góc nhọn bằng nhau', 'Chu vi bằng nhau', 'Cùng một góc vuông'], 'Một góc vuông + một góc nhọn bằng nhau → đồng dạng theo g.g.'),
    ],
  },
  '8-37': {
    th: [
      'Hai hình <b>đồng dạng</b> nếu hình này là bản phóng to hoặc thu nhỏ (có thể kèm xoay, lật) của hình kia theo tỉ số k.',
      'Mọi độ dài tương ứng đều nhân với tỉ số k.',
    ],
    ex: ['Ảnh 4 cm × 6 cm phóng to với k = 2,5. Kích thước mới là bao nhiêu?', '4·2,5 = <b>10 cm</b> và 6·2,5 = <b>15 cm</b>.'],
    err: '❌ <b>Sai:</b> Nghĩ rằng khi phóng to cạnh gấp k lần thì diện tích cũng gấp k lần.<br>✅ <b>Đúng:</b> Độ dài gấp k lần thì diện tích gấp <b>k² lần</b>.',
    mini: [
      () => { const a = ri(3, 8), k = ri(2, 5); return Q(`Hình chữ nhật cạnh ${a} cm được phóng to với tỉ số k = ${k}. Cạnh mới dài bao nhiêu cm?`, a * k, `${a}·${k} = ${a * k} cm.`); },
      () => { const a = ri(10, 20); return Q(`Thu nhỏ một đoạn dài ${a} cm với tỉ số k = 0,5. Độ dài mới là bao nhiêu cm?`, a * 0.5, `${a}·0,5 = ${fm(a * 0.5)} cm.`); },
    ],
  },
  '8-38': {
    th: [
      '<b>Hình chóp tam giác đều:</b> Đáy là tam giác đều, 3 mặt bên là 3 tam giác cân bằng nhau chung đỉnh S. Chân đường cao là tâm O của đáy.',
      '<b>Trung đoạn d</b> là đường cao mặt bên kẻ từ S. <code>S_xq = p·d</code> (p = nửa chu vi đáy); <code>V = ⅓·S_đáy·h</code>.',
    ],
    ex: ['Chóp tam giác đều cạnh đáy 6 cm, trung đoạn 5 cm. Tính S_xq.', 'p = (3·6)/2 = 9 cm ⇒ S_xq = 9·5 = <b>45 cm²</b>.'],
    err: '❌ <b>Sai:</b> Nhầm trung đoạn d với chiều cao h của hình chóp, hoặc quên hệ số ⅓ khi tính thể tích.<br>✅ <b>Đúng:</b> <code>S_xq = p·d</code> (dùng trung đoạn d); <code>V = ⅓·S_đáy·h</code> (dùng chiều cao h).',
    mini: [
      () => { const a = 2 * ri(2, 6), d = ri(3, 8); return Q(`Chóp tam giác đều cạnh đáy ${a} cm, trung đoạn ${d} cm. Tính S_xq (cm²).`, 1.5 * a * d, `p = ${1.5 * a} cm ⇒ S_xq = ${1.5 * a}·${d} = ${1.5 * a * d} cm².`); },
      () => { const S = ri(6, 24), h = 3 * ri(2, 5); return Q(`Chóp tam giác đều có S_đáy = ${S} cm², chiều cao h = ${h} cm. Tính thể tích (cm³).`, (S * h) / 3, `V = ⅓·${S}·${h} = ${(S * h) / 3} cm³.`); },
    ],
  },
  '8-39': {
    th: [
      '<b>Hình chóp tứ giác đều:</b> Đáy là hình vuông cạnh a, 4 mặt bên là 4 tam giác cân bằng nhau. Chân đường cao SO là tâm hình vuông đáy.',
      'Công thức: <code>p = 2a</code>, <code>S_xq = p·d = 2ad</code>; <code>V = ⅓·a²·h</code>; liên hệ <code>d² = h² + (a/2)²</code>.',
    ],
    ex: ['Chóp tứ giác đều cạnh đáy 6 cm, chiều cao 4 cm. Tính d và V.', 'd = √(4² + 3²) = <b>5 cm</b>; V = ⅓·6²·4 = <b>48 cm³</b>.'],
    err: '❌ <b>Sai:</b> Dùng công thức <code>d² = h² + a²</code> thay vì <code>h² + (a/2)²</code>.<br>✅ <b>Đúng:</b> Khoảng cách từ tâm O đến trung điểm cạnh đáy là <b>nửa cạnh</b> <code>a/2</code>.',
    mini: [
      () => { const a = ri(3, 8), h = 3 * ri(1, 4); return Q(`Chóp tứ giác đều cạnh đáy ${a} cm, chiều cao ${h} cm. Tính thể tích (cm³).`, (a * a * h) / 3, `V = ⅓·${a}²·${h} = ${(a * a * h) / 3} cm³.`); },
      () => { const a = ri(3, 8), d = ri(4, 10); return Q(`Chóp tứ giác đều cạnh đáy ${a} cm, trung đoạn ${d} cm. Tính S_xq (cm²).`, 2 * a * d, `S_xq = 2·${a}·${d} = ${2 * a * d} cm².`); },
    ],
  },

  // ===== LỚP 9 =====
  '9-1': {
    th: [
      '<b>Phương trình bậc nhất hai ẩn:</b> <code>ax + by = c</code> (a, b không đồng thời bằng 0). Tập nghiệm được biểu diễn bởi một đường thẳng trên mặt phẳng Oxy.',
      'Nghiệm của <b>hệ hai phương trình</b> là cặp (x₀; y₀) đồng thời thỏa mãn cả hai phương trình (giao điểm 2 đường thẳng).',
    ],
    ex: ['Cặp (2; 1) có là nghiệm của hệ x + y = 3 và 2x − y = 3 không?', 'Thay vào: 2 + 1 = 3 ✓ và 2·2 − 1 = 3 ✓ ⇒ <b>Có</b>.'],
    err: '❌ <b>Sai:</b> Chỉ thử nghiệm vào 1 phương trình thấy đúng đã kết luận là nghiệm của cả hệ.<br>✅ <b>Đúng:</b> Nghiệm của hệ phải làm đúng <b>cả hai</b> phương trình.',
    mini: [
      () => { const x = ri(1, 5), y = ri(1, 5), ok = Math.random() < 0.5, c = 2 * x + y + (ok ? 0 : 2); return MC(`Cặp (${x}; ${y}) có là nghiệm của 2x + y = ${c} không?`, ok ? ['Có', 'Không'] : ['Không', 'Có'], `2·${x} + ${y} = ${2 * x + y} ${ok ? '=' : '≠'} ${c}.`); },
      () => { const x = ri(1, 6); return Q(`Tìm y để (x = ${x}; y) là nghiệm của 3x − y = 5.`, 3 * x - 5, `y = 3·${x} − 5 = ${3 * x - 5}.`); },
    ],
  },
  '9-2': {
    th: [
      '<b>Phương pháp thế:</b> Rút một ẩn từ 1 phương trình rồi thế vào phương trình còn lại.',
      '<b>Phương pháp cộng đại số:</b> Nhân để hệ số một ẩn bằng nhau hoặc đối nhau rồi trừ hoặc cộng từng vế.',
    ],
    ex: ['Giải hệ x + y = 7; x − y = 1.', 'Cộng từng vế: 2x = 8 ⇒ x = 4, y = 3. Nghiệm <b>(4; 3)</b>.'],
    err: '❌ <b>Sai:</b> Khi trừ hai phương trình quên đổi dấu vế phải hoặc sai dấu hệ số âm.<br>✅ <b>Đúng:</b> Sau khi tìm được (x; y), luôn thay ngược lại kiểm tra cả 2 phương trình.',
    mini: [
      () => { const x = ri(-3, 5), y = ri(-3, 5); return PAIR(`Giải hệ phương trình:<br>x + y = ${fm(x + y)}<br>x − y = ${fm(x - y)}`, x, y, `Cộng vế được 2x = ${fm(2 * x)} ⇒ x = ${fm(x)}, y = ${fm(y)}.`); },
      () => { const x = ri(1, 4), y = ri(1, 4); return PAIR(`Giải hệ:<br>2x + y = ${2 * x + y}<br>x + y = ${x + y}`, x, y, `Trừ từng vế: x = ${x}, suy ra y = ${y}.`); },
    ],
  },
  '9-3': {
    th: [
      'Giải bài toán bằng cách lập hệ phương trình: (1) Chọn 2 ẩn x, y kèm <b>đơn vị và điều kiện</b>; (2) Lập 2 phương trình; (3) Giải hệ, đối chiếu điều kiện và trả lời.',
    ],
    ex: ['Tổng hai số là 20, hiệu là 4. Tìm hai số đó.', 'x + y = 20 và x − y = 4 ⇒ x = <b>12</b>, y = <b>8</b>.'],
    err: '❌ <b>Sai:</b> Quên đổi phút sang giờ (vd: 15 phút viết thành 0,15 giờ thay vì 0,25 giờ).<br>✅ <b>Đúng:</b> Chia số phút cho 60 để đổi ra giờ (15 phút = 15/60 = 0,25 giờ).',
    mini: [
      () => { const y = ri(4, 15), x = y + ri(2, 10); return Q(`Tổng hai số là ${x + y}, hiệu của chúng là ${x - y}. Tìm số lớn.`, x, `Số lớn = (${x + y} + ${x - y}) : 2 = ${x}.`); },
      () => { const c = ri(5, 15); return Q(`Một hình chữ nhật có chu vi ${2 * (2 * c + 2)} cm, chiều dài hơn chiều rộng 2 cm. Tìm chiều rộng (cm).`, c, `Nửa chu vi = ${2 * c + 2}, chiều rộng = (${2 * c + 2} − 2) : 2 = ${c} cm.`); },
    ],
  },
  '9-4': {
    th: [
      '<b>Phương trình tích:</b> <code>(ax + b)(cx + d) = 0 ⇔ ax + b = 0 hoặc cx + d = 0</code>.',
      '<b>Phương trình chứa ẩn ở mẫu:</b> (1) Tìm ĐKXĐ (mọi mẫu ≠ 0); (2) Quy đồng khử mẫu; (3) Giải; (4) Loại nghiệm vi phạm ĐKXĐ.',
    ],
    ex: [`Giải ${frac(1, 'x − 2')} = ${frac(2, 'x − 1')}.`, 'ĐKXĐ: x ≠ 2, x ≠ 1. Quy đồng: x − 1 = 2(x − 2) ⇒ <b>x = 3</b> (thỏa ĐKXĐ).'],
    err: '❌ <b>Sai:</b> Quên tìm ĐKXĐ nên nhận luôn nghiệm làm mẫu bằng 0.<br>✅ <b>Đúng:</b> Luôn đặt ĐKXĐ ngay dòng đầu tiên và đối chiếu lại ở bước cuối.',
    mini: [
      () => { const a = ri(1, 6), b = ri(1, 6); return Q(`Phương trình (x − ${a})(x + ${b}) = 0 có nghiệm dương là bao nhiêu?`, a, `x = ${a} hoặc x = −${b} ⇒ nghiệm dương x = ${a}.`); },
      () => { const a = ri(2, 8); return Q(`Điều kiện xác định của ${frac(3, `x − ${a}`)} = 1 là x ≠ ?`, a, `x − ${a} ≠ 0 ⇔ x ≠ ${a}.`); },
    ],
  },
  '9-5': {
    th: [
      'Tính chất bất đẳng thức: Cộng cùng số vào hai vế → giữ nguyên chiều.',
      'Nhân hai vế với số <b>dương</b> → giữ nguyên chiều; nhân với số <b>âm</b> → <b>đổi chiều</b> bất đẳng thức.',
    ],
    ex: ['Cho a &lt; b. So sánh −2a + 1 và −2b + 1.', 'Nhân với −2 (âm) phải đổi chiều: −2a &gt; −2b ⇒ <b>−2a + 1 &gt; −2b + 1</b>.'],
    err: '❌ <b>Sai:</b> Nhân hai vế bất đẳng thức với số âm nhưng quên đổi chiều.<br>✅ <b>Đúng:</b> Hễ nhân hoặc chia cho số âm là phải đảo chiều ngay lập tức.',
    mini: [
      () => MC('Cho a > b. Khẳng định nào ĐÚNG?', ['−5a < −5b', '−5a > −5b', 'a − 3 < b − 3', '2a < 2b'], 'Nhân với −5 (số âm) thì bất đẳng thức đổi chiều.'),
      () => MC('Cho a < b. So sánh a + 2026 và b + 2026:', ['a + 2026 < b + 2026', 'a + 2026 > b + 2026', 'a + 2026 = b + 2026'], 'Cộng hai vế với cùng một số giữ nguyên chiều.'),
    ],
  },
  '9-6': {
    th: [
      '<b>Bất phương trình bậc nhất một ẩn:</b> <code>ax + b &gt; 0</code> (hoặc &lt;, ≥, ≤) với a ≠ 0.',
      'Giải bằng chuyển vế (đổi dấu) và chia hai vế cho a (nhớ <b>đổi chiều</b> nếu a &lt; 0).',
    ],
    ex: ['Giải −3x + 12 ≥ 0.', '−3x ≥ −12 ⇔ <b>x ≤ 4</b> (chia cho −3 nên đổi chiều).'],
    err: '❌ <b>Sai:</b> Chia hai vế cho số âm mà giữ nguyên dấu ≥ hoặc &gt;.<br>✅ <b>Đúng:</b> Luôn kiểm tra dấu hệ số a trước khi chia hai vế.',
    mini: [
      () => { const k = ri(2, 8); return MC(`Nghiệm của bất phương trình −2x + ${2 * k} > 0 là:`, [`x < ${k}`, `x > ${k}`, `x < −${k}`, `x > −${k}`], `−2x > −${2 * k} ⇔ x < ${k}.`); },
      () => { const k = ri(2, 7); return Q(`Tìm nghiệm nguyên lớn nhất của x < ${k}.`, k - 1, `Số nguyên lớn nhất nhỏ hơn ${k} là ${k - 1}.`); },
    ],
  },
  '9-7': {
    th: [
      'Biểu thức <code>√A</code> xác định (có nghĩa) khi và chỉ khi <code>A ≥ 0</code>.',
      'Hằng đẳng thức quan trọng: <code>√(A²) = |A|</code> (= A nếu A ≥ 0; = −A nếu A &lt; 0).',
    ],
    ex: ['Rút gọn √((2 − √5)²).', '|2 − √5| = <b>√5 − 2</b> (vì 2 = √4 &lt; √5 nên 2 − √5 &lt; 0).'],
    err: '❌ <b>Sai:</b> Viết thẳng <code>√((2 − √5)²) = 2 − √5</code> (ra số âm!) hoặc quên trị tuyệt đối.<br>✅ <b>Đúng:</b> Phải qua bước trị tuyệt đối <code>|A|</code> rồi mới xét dấu để phá dấu giá trị tuyệt đối.',
    mini: [
      () => { const a = ri(3, 12); return Q(`Tính √((−${a})²).`, a, `√((−${a})²) = |−${a}| = ${a}.`); },
      () => { const a = ri(1, 8); return MC(`√(x − ${a}) xác định khi:`, [`x ≥ ${a}`, `x > ${a}`, `x ≤ ${a}`, `x ≠ ${a}`], `Điều kiện: x − ${a} ≥ 0 ⇔ x ≥ ${a}.`); },
    ],
  },
  '9-8': {
    th: [
      '<b>Khai phương một tích:</b> <code>√(A·B) = √A·√B</code> (A ≥ 0, B ≥ 0).',
      '<b>Khai phương một thương:</b> <code>√(A/B) = √A / √B</code> (A ≥ 0, B &gt; 0).',
    ],
    ex: ['Tính √3·√12 và √(49/16).', '√(3·12) = √36 = <b>6</b>; √49 / √16 = <b>7/4</b>.'],
    err: '❌ <b>Sai:</b> Tách tổng <code>√(a + b) = √a + √b</code> (sai hoàn toàn!).<br>✅ <b>Đúng:</b> Quy tắc tách căn chỉ đúng với <b>phép nhân</b> và <b>phép chia</b>, KHÔNG dùng cho cộng/trừ.',
    mini: [
      () => { const m = pick([2, 3, 5]), a = ri(2, 4), b = ri(2, 4); return Q(`Tính √${m * a * a}·√${m * b * b}.`, m * a * b, `√(${m * a * a}·${m * b * b}) = ${m * a * b}.`); },
      () => { const a = ri(2, 7), b = ri(2, 7); return Q(`Tính √(${a * a}/${b * b}) (nhập a/b).`, a / b, `√${a * a} : √${b * b} = ${fr(a, b)}.`); },
    ],
  },
  '9-9': {
    th: [
      'Đưa thừa số ra ngoài dấu căn: <code>√(A²B) = |A|√B</code> (B ≥ 0).',
      `<b>Trục căn thức ở mẫu:</b> <code>${frac('A', '√B')} = ${frac('A√B', 'B')}</code>; <code>${frac('C', '√A − √B')} = ${frac('C(√A + √B)', 'A − B')}</code>.`,
    ],
    ex: ['Rút gọn √20 + √45 − √5.', '2√5 + 3√5 − √5 = <b>4√5</b>.'],
    err: '❌ <b>Sai:</b> Đưa số âm vào trong dấu căn nhưng viết <code>−2√3 = √((−2)²·3) = √12</code> (làm mất dấu trừ!).<br>✅ <b>Đúng:</b> Phải giữ dấu trừ bên ngoài: <code>−2√3 = −√12</code>.',
    mini: [
      () => { const a = ri(2, 5), b = ri(2, 5); return Q(`Rút gọn ${a}√3 + ${b}√3 = k√3. Tìm k.`, a + b, `(${a} + ${b})√3 = ${a + b}√3.`); },
      () => { const k = ri(2, 6); return Q(`Đưa thừa số ra ngoài dấu căn: √${k * k * 2} = a√2. Tìm a.`, k, `√(${k}²·2) = ${k}√2.`); },
    ],
  },
  '9-10': {
    th: [
      '<b>Căn bậc ba</b> của số thực a là số x sao cho <code>x³ = a</code>, kí hiệu <code>∛a</code>.',
      'Mọi số thực đều có đúng một căn bậc ba (số âm có căn bậc ba âm, vd: <code>∛(−27) = −3</code>).',
    ],
    ex: ['Tính ∛64 − ∛(−8).', '4 − (−2) = <b>6</b>.'],
    err: '❌ <b>Sai:</b> Nhầm rằng căn bậc ba không tồn tại với số âm (giống căn bậc hai).<br>✅ <b>Đúng:</b> <code>∛a</code> xác định với <b>mọi số thực a</b> (cả âm, 0 và dương).',
    mini: [
      () => { const n = nz(-5, 5); return Q(`Tính ∛(${fm(n ** 3)}).`, n, `${p(n)}³ = ${fm(n ** 3)} ⇒ kết quả là ${fm(n)}.`); },
      () => { const a = ri(2, 4); return Q(`Tìm x biết ∛x = ${a}.`, a ** 3, `x = ${a}³ = ${a ** 3}.`); },
    ],
  },
  '9-11': {
    th: [
      `Trong tam giác vuông, với góc nhọn α: <code>sin α = ${frac('đối', 'huyền')}</code>, <code>cos α = ${frac('kề', 'huyền')}</code>, <code>tan α = ${frac('đối', 'kề')}</code>, <code>cot α = ${frac('kề', 'đối')}</code>.`,
      'Hai góc phụ nhau: <code>sin α = cos(90° − α)</code>; <code>tan α = cot(90° − α)</code>.',
    ],
    ex: ['Tam giác ABC vuông tại A, AB = 3, AC = 4, BC = 5. Tính sin B và tan B.', 'sin B = AC/BC = <b>4/5</b>; tan B = AC/AB = <b>4/3</b>.'],
    err: '❌ <b>Sai:</b> Nhầm cạnh đối với cạnh kề khi đổi từ góc B sang góc C.<br>✅ <b>Đúng:</b> Vẽ hình và đánh dấu rõ: đối diện góc B là AC, kề góc B là AB.',
    mini: [
      () => { const [a, b, c] = pick(TRIPLES.slice(0, 4)); return Q(`ΔABC vuông tại A có AB = ${a}, AC = ${b}, BC = ${c}. Tính sin B (nhập a/b).`, b / c, `sin B = AC/BC = ${fr(b, c)}.`); },
      () => MC('Giá trị của sin 30° bằng:', ['1/2', '√3/2', '√2/2', '1'], 'sin 30° = cos 60° = 1/2.'),
    ],
  },
  '9-12': {
    th: [
      'Cạnh góc vuông = <code>cạnh huyền × sin góc đối</code> = <code>cạnh huyền × cos góc kề</code>.',
      'Cạnh góc vuông = <code>cạnh góc vuông kia × tan góc đối</code> = <code>cạnh góc vuông kia × cot góc kề</code>.',
    ],
    ex: ['ΔABC vuông tại A, BC = 10 cm, ∠B = 30°. Tính AC.', 'AC = BC·sin 30° = 10·½ = <b>5 cm</b>.'],
    err: '❌ <b>Sai:</b> Máy tính cầm tay đang ở chế độ Radian (R) khiến bấm <code>sin 30</code> ra kết quả sai.<br>✅ <b>Đúng:</b> Luôn kiểm tra màn hình máy tính hiển thị chữ <b>D (Degree)</b> trước khi tính.',
    mini: [
      () => { const c = 2 * ri(3, 10); return Q(`ΔABC vuông tại A có BC = ${c} cm, ∠B = 30°. Tính AC (cm).`, c / 2, `AC = ${c}·sin 30° = ${c / 2} cm.`); },
      () => { const b = ri(4, 15); return Q(`ΔABC vuông tại A có AB = ${b} cm, ∠B = 45°. Tính AC (cm).`, b, `AC = ${b}·tan 45° = ${b} cm.`); },
    ],
  },
  '9-13': {
    th: [
      'Đường tròn <code>(O; R)</code> gồm tất cả các điểm cách O đúng bằng R.',
      'Điểm M nằm trong đường tròn nếu <code>OM &lt; R</code>, trên đường tròn nếu <code>OM = R</code>, ngoài đường tròn nếu <code>OM &gt; R</code>.',
      'Đường kính là dây lớn nhất, dài <code>2R</code>.',
    ],
    ex: ['Cho đường tròn (O; 6 cm) và OM = 8 cm. Điểm M nằm ở đâu?', 'Vì OM = 8 &gt; R = 6 nên M nằm <b>ngoài đường tròn</b>.'],
    err: '❌ <b>Sai:</b> Nhầm bán kính R với đường kính 2R.<br>✅ <b>Đúng:</b> Đường kính d = 2R; bán kính R = d/2.',
    mini: [
      () => { const r = ri(4, 12); return Q(`Đường tròn (O; ${r} cm) có dây dài nhất dài bao nhiêu cm?`, 2 * r, `Dây lớn nhất là đường kính = 2·${r} = ${2 * r} cm.`); },
      () => MC('Cho (O; 5 cm) và điểm A có OA = 3 cm. Điểm A nằm:', ['Bên trong đường tròn', 'Trên đường tròn', 'Bên ngoài đường tròn'], 'OA = 3 < R = 5 nên A nằm bên trong.'),
    ],
  },
  '9-14': {
    th: [
      '<b>Đường kính vuông góc với một dây</b> thì đi qua trung điểm của dây ấy.',
      '<b>Góc ở tâm</b> có đỉnh tại tâm O; số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó; cung lớn = <code>360° − số đo cung nhỏ</code>.',
    ],
    ex: ['Góc ở tâm ∠AOB = 80°. Tính số đo cung nhỏ và cung lớn AB.', 'Cung nhỏ = <b>80°</b>; cung lớn = 360° − 80° = <b>280°</b>.'],
    err: '❌ <b>Sai:</b> Cho rằng đường kính đi qua trung điểm dây bất kỳ đều vuông góc với dây (quên trường hợp dây chính là đường kính!).<br>✅ <b>Đúng:</b> Phải là dây <b>không đi qua tâm</b>.',
    mini: [
      () => { const a = ri(50, 140); return Q(`Góc ở tâm ∠AOB = ${a}°. Số đo cung lớn AB là bao nhiêu độ?`, 360 - a, `360° − ${a}° = ${360 - a}°.`); },
      () => Q('Nửa đường tròn có số đo bằng bao nhiêu độ?', 180, 'Nửa đường tròn ứng với góc bẹt 180°.'),
    ],
  },
  '9-15': {
    th: [
      `Độ dài đường tròn <code>C = 2πR</code>; độ dài cung n°: <code>l = ${frac('πRn', 180)}</code>.`,
      `Diện tích hình tròn <code>S = πR²</code>; hình quạt tròn n°: <code>S = ${frac('πR²n', 360)}</code>; hình vành khuyên: <code>S = π(R² − r²)</code>.`,
    ],
    ex: ['Tính diện tích hình quạt 90° của hình tròn bán kính 4 cm.', `S = ${frac('π·4²·90', 360)} = <b>4π cm²</b>.`],
    err: '❌ <b>Sai:</b> Nhầm mẫu số 180 (độ dài cung) với 360 (diện tích hình quạt).<br>✅ <b>Đúng:</b> Độ dài cung chia 180 (<code>πRn/180</code>); diện tích quạt chia 360 (<code>πR²n/360</code>).',
    mini: [
      () => { const R = ri(2, 6); return PI(`Tính độ dài cung 180° của đường tròn bán kính ${R} cm.`, R, `l = π·${R}·180/180 = ${R}π cm.`); },
      () => { const R = ri(4, 8), r = ri(1, R - 1); return PI(`Tính diện tích hình vành khuyên giữa hai đường tròn đồng tâm bán kính ${R} cm và ${r} cm.`, R * R - r * r, `S = π(${R}² − ${r}²) = ${R * R - r * r}π cm².`); },
    ],
  },
  '9-16': {
    th: [
      'Gọi d là khoảng cách từ O tới đường thẳng a: <code>d &lt; R</code> cắt tại 2 điểm; <code>d = R</code> tiếp xúc (tiếp tuyến); <code>d &gt; R</code> không giao nhau.',
      '<b>Tiếp tuyến</b> vuông góc với bán kính tại tiếp điểm. Hai tiếp tuyến cắt nhau tại M thì <code>MA = MB</code> và MO là phân giác ∠AMB.',
    ],
    ex: ['Đường tròn (O; 5 cm), đường thẳng a cách O một khoảng 5 cm. Có mấy điểm chung?', 'd = R = 5 ⇒ tiếp xúc, có <b>1 điểm chung</b>.'],
    err: '❌ <b>Sai:</b> Thấy đoạn thẳng vuông góc với bán kính nhưng chưa kiểm tra xem chân vuông góc có nằm trên đường tròn không đã kết luận tiếp tuyến.<br>✅ <b>Đúng:</b> Đường thẳng phải đi qua một điểm thuộc (O) và vuông góc bán kính tại điểm đó.',
    mini: [
      () => MC('Nếu khoảng cách d từ tâm O đến đường thẳng nhỏ hơn bán kính R thì chúng:', ['Cắt nhau tại 2 điểm', 'Tiếp xúc nhau', 'Không giao nhau'], 'd < R ⇒ cắt nhau tại 2 điểm phân biệt.'),
      () => { const ma = ri(4, 12); return Q(`Hai tiếp tuyến tại A và B của (O) cắt nhau tại M, biết MA = ${ma} cm. Tính MB (cm).`, ma, `Tính chất hai tiếp tuyến cắt nhau: MB = MA = ${ma} cm.`); },
    ],
  },
  '9-17': {
    th: [
      'Với (O; R), (O′; r), R ≥ r và d = OO′: <b>Cắt nhau</b> khi <code>R − r &lt; d &lt; R + r</code>.',
      '<b>Tiếp xúc ngoài:</b> <code>d = R + r</code>. <b>Tiếp xúc trong:</b> <code>d = R − r</code>. <b>Ngoài nhau:</b> <code>d &gt; R + r</code>. <b>Đựng nhau:</b> <code>d &lt; R − r</code>.',
    ],
    ex: ['Cho (O; 7 cm) và (O′; 3 cm) có OO′ = 4 cm. Vị trí tương đối?', 'OO′ = 7 − 3 = R − r ⇒ <b>Tiếp xúc trong</b>.'],
    err: '❌ <b>Sai:</b> Quên điều kiện chặn dưới <code>d &gt; R − r</code> khi kiểm tra hai đường tròn cắt nhau.<br>✅ <b>Đúng:</b> Phải kẹp đủ hai đầu: <code>R − r &lt; d &lt; R + r</code>.',
    mini: [
      () => MC('Hai đường tròn (O; 6 cm) và (O′; 4 cm) tiếp xúc ngoài khi khoảng cách OO′ bằng:', ['10 cm', '2 cm', '5 cm', '12 cm'], 'Tiếp xúc ngoài: OO′ = R + r = 6 + 4 = 10 cm.'),
      () => MC('Với R = 5 cm, r = 3 cm, OO′ = 6 cm thì hai đường tròn:', ['Cắt nhau', 'Tiếp xúc ngoài', 'Ngoài nhau', 'Đựng nhau'], '5 − 3 < 6 < 5 + 3 ⇒ cắt nhau.'),
    ],
  },
  '9-18': {
    th: [
      'Đồ thị hàm số <code>y = ax²</code> (a ≠ 0) là <b>parabol</b> đỉnh O(0; 0), nhận trục tung Oy làm trục đối xứng.',
      '<code>a &gt; 0</code>: parabol quay lên (nằm phía trên Ox, O thấp nhất). <code>a &lt; 0</code>: parabol quay xuống (nằm phía dưới Ox, O cao nhất).',
    ],
    ex: ['Điểm M(2; 12) thuộc đồ thị y = ax². Tìm a.', '12 = a·2² = 4a ⇒ <b>a = 3</b>.'],
    err: '❌ <b>Sai:</b> Thay nhầm hoành độ vào y và tung độ vào x.<br>✅ <b>Đúng:</b> Điểm (x₀; y₀) thuộc đồ thị thì thay <code>x = x₀</code>, <code>y = y₀</code>.',
    mini: [
      () => { const a = nz(-3, 3), x = ri(1, 3); return Q(`Cho parabol y = ${fm(a)}x². Tính y tại x = ${x}.`, a * x * x, `y = ${fm(a)}·${x}² = ${fm(a * x * x)}.`); },
      () => MC('Đồ thị hàm số y = −2x² nhận trục nào làm trục đối xứng?', ['Trục tung Oy', 'Trục hoành Ox', 'Đường thẳng y = x'], 'Parabol y = ax² luôn đối xứng qua trục tung Oy.'),
    ],
  },
  '9-19': {
    th: [
      '<b>Phương trình bậc hai:</b> <code>ax² + bx + c = 0</code> (a ≠ 0). Tính biệt thức <code>Δ = b² − 4ac</code>.',
      `<code>Δ &gt; 0</code>: 2 nghiệm phân biệt <code>x = ${frac('−b ± √Δ', '2a')}</code>; <code>Δ = 0</code>: nghiệm kép <code>x = ${frac('−b', '2a')}</code>; <code>Δ &lt; 0</code>: vô nghiệm.`,
    ],
    ex: ['Giải x² − 6x + 5 = 0.', 'Δ = 36 − 20 = 16 &gt; 0 ⇒ x₁ = (6 + 4)/2 = <b>5</b>; x₂ = (6 − 4)/2 = <b>1</b>.'],
    err: '❌ <b>Sai:</b> Trong <code>Δ = b² − 4ac</code> quên bình phương dấu âm của b hoặc nhầm dấu khi a·c &lt; 0.<br>✅ <b>Đúng:</b> Luôn viết <code>(b)² − 4·(a)·(c)</code> đầy đủ dấu ngoặc.',
    mini: [
      () => { const a = 1, b = ri(-5, 5), c = ri(-5, 5), D = b * b - 4 * a * c; return Q(`Tính biệt thức Δ của ${poly([[a, 2], [b, 1], [c, 0]])} = 0.`, D, `Δ = ${p(b)}² − 4·1·${p(c)} = ${D}.`); },
      () => { const r1 = ri(1, 4), r2 = r1 + ri(1, 4); return Q(`Phương trình x² − ${r1 + r2}x + ${r1 * r2} = 0 có nghiệm lớn hơn bằng bao nhiêu?`, r2, `(x − ${r1})(x − ${r2}) = 0 ⇒ nghiệm lớn hơn là ${r2}.`); },
    ],
  },
  '9-20': {
    th: [
      `<b>Định lí Viète:</b> Nếu phương trình ax² + bx + c = 0 có hai nghiệm x₁, x₂ thì <code>x₁ + x₂ = −b/a</code> và <code>x₁·x₂ = c/a</code>.`,
      'Nhẩm nghiệm nhanh: <code>a + b + c = 0 ⇒ x₁ = 1, x₂ = c/a</code>; <code>a − b + c = 0 ⇒ x₁ = −1, x₂ = −c/a</code>.',
    ],
    ex: ['Cho 2x² − 7x + 3 = 0. Tính x₁ + x₂ và x₁·x₂.', 'x₁ + x₂ = <b>7/2</b>; x₁·x₂ = <b>3/2</b>.'],
    err: '❌ <b>Sai:</b> Áp dụng Viète quên dấu trừ ở <code>x₁ + x₂ = −b/a</code>, hoặc quên kiểm tra điều kiện <code>Δ ≥ 0</code>.<br>✅ <b>Đúng:</b> Phải đảm bảo phương trình có nghiệm (<code>Δ ≥ 0</code>) mới dùng được Viète.',
    mini: [
      () => { const x1 = ri(-3, 4), x2 = ri(1, 5); return Q(`Tổng hai nghiệm của x² − ${x1 + x2}x + ${x1 * x2} = 0 là bao nhiêu?`, x1 + x2, `x₁ + x₂ = −b/a = ${x1 + x2}.`); },
      () => { const c = ri(2, 9); return Q(`Phương trình x² − ${c + 1}x + ${c} = 0 có một nghiệm bằng 1. Nghiệm còn lại là bao nhiêu?`, c, `Nhẩm a + b + c = 0 ⇒ x₂ = c/a = ${c}.`); },
    ],
  },
  '9-21': {
    th: [
      'Giải bài toán bằng cách lập phương trình bậc hai: chọn ẩn và đặt điều kiện → lập phương trình → giải bằng Δ → loại nghiệm không thỏa điều kiện.',
    ],
    ex: ['Tích hai số tự nhiên liên tiếp là 72. Tìm số bé.', 'x(x + 1) = 72 ⇔ x² + x − 72 = 0 ⇒ x = <b>8</b> (loại −9).'],
    err: '❌ <b>Sai:</b> Giải ra hai nghiệm của phương trình bậc hai rồi kết luận cả hai (quên loại nghiệm âm với độ dài, số người…).<br>✅ <b>Đúng:</b> Đối chiếu từng nghiệm với điều kiện đặt ra lúc đầu.',
    mini: [
      () => { const x = ri(4, 12); return Q(`Tích hai số tự nhiên liên tiếp bằng ${x * (x + 1)}. Tìm số nhỏ.`, x, `x(x + 1) = ${x * (x + 1)} ⇒ x = ${x}.`); },
      () => { const w = ri(3, 9), l = w + 3; return Q(`Hình chữ nhật có chiều dài hơn chiều rộng 3 m và diện tích ${w * l} m². Tính chiều rộng (m).`, w, `x(x + 3) = ${w * l} ⇒ x = ${w} m.`); },
    ],
  },
  '9-22': {
    th: [
      '<b>Tần số</b> của một giá trị là số lần giá trị đó xuất hiện trong mẫu số liệu.',
      'Tổng tất cả các tần số đúng bằng cỡ mẫu (tổng số dữ liệu).',
    ],
    ex: ['Dãy điểm: 6, 8, 7, 8, 9, 8. Tìm tần số của điểm 8.', 'Số 8 xuất hiện <b>3</b> lần ⇒ tần số = 3.'],
    err: '❌ <b>Sai:</b> Đếm sót phần tử khi lập bảng tần số cho dãy dài.<br>✅ <b>Đúng:</b> Sau khi đếm xong luôn cộng lại các tần số xem có đúng bằng tổng số phần tử ban đầu không.',
    mini: [
      () => { const k = ri(3, 6); return Q(`Trong mẫu gồm 12 số, giá trị 7 xuất hiện ${k} lần. Tần số của 7 là bao nhiêu?`, k, `Tần số chính là số lần xuất hiện: ${k}.`); },
      () => Q('Bảng tần số có 4 giá trị với tần số lần lượt là 4, 6, 8, 2. Cỡ mẫu (tổng số dữ liệu) là bao nhiêu?', 20, '4 + 6 + 8 + 2 = 20.'),
    ],
  },
  '9-23': {
    th: [
      `<b>Tần số tương đối:</b> <code>f = ${frac('tần số n', 'cỡ mẫu N')}·100%</code>.`,
      'Tổng các tần số tương đối luôn bằng <b>100%</b>.',
    ],
    ex: ['Trong 40 học sinh có 10 bạn đạt điểm Giỏi. Tìm tần số tương đối.', `${frac(10, 40)}·100% = <b>25%</b>.`],
    err: '❌ <b>Sai:</b> Quên nhân 100% khi yêu cầu đơn vị phần trăm.<br>✅ <b>Đúng:</b> Tỉ số 10/40 = 0,25 = 25%.',
    mini: [
      () => { const N = pick([20, 25, 50]), k = ri(2, N - 2); return Q(`Trong ${N} học sinh, giá trị A có tần số ${k}. Tần số tương đối của A là bao nhiêu %?`, (k * 100) / N, `${frac(k, N)}·100% = ${fm((k * 100) / N)}%.`); },
      () => Q('Tổng các tần số tương đối của một mẫu dữ liệu bằng bao nhiêu phần trăm?', 100, 'Tổng luôn bằng 100%.'),
    ],
  },
  '9-24': {
    th: [
      '<b>Ghép nhóm số liệu:</b> Chia dải giá trị thành các nửa khoảng <code>[a; b)</code> (lấy giá trị x thỏa <code>a ≤ x &lt; b</code>).',
    ],
    ex: ['Nhóm [150; 160) gồm những số nào trong: 149, 150, 158, 160?', 'Chỉ gồm <b>150 và 158</b> (vì 160 không thuộc nửa khoảng [150; 160)).'],
    err: '❌ <b>Sai:</b> Đếm luôn đầu mút bên phải <code>b</code> vào nhóm <code>[a; b)</code>.<br>✅ <b>Đúng:</b> Ngoặc vuông <code>[</code> lấy <code>a</code>; ngoặc tròn <code>)</code> KHÔNG lấy <code>b</code>.',
    mini: [
      () => MC('Trong bảng ghép nhóm [10; 20), [20; 30), giá trị 20 thuộc nhóm nào?', ['[20; 30)', '[10; 20)', 'Cả hai nhóm', 'Không thuộc nhóm nào'], 'Nửa khoảng [20; 30) lấy giá trị ≥ 20 và < 30.'),
      () => Q('Mẫu có 3 nhóm với tần số lần lượt 5, 12, 8. Cỡ mẫu bằng bao nhiêu?', 25, '5 + 12 + 8 = 25.'),
    ],
  },
  '9-25': {
    th: [
      '<b>Không gian mẫu Ω</b> là tập hợp tất cả các kết quả có thể xảy ra của phép thử ngẫu nhiên.',
      'Tung 2 đồng xu: n(Ω) = 4; Tung 3 đồng xu: n(Ω) = 8; Gieo 2 xúc xắc: n(Ω) = 36.',
    ],
    ex: ['Gieo 1 đồng xu và 1 xúc xắc. Không gian mẫu có bao nhiêu phần tử?', '2·6 = <b>12 phần tử</b>.'],
    err: '❌ <b>Sai:</b> Cho rằng gieo 2 xúc xắc thì kết quả (1; 2) và (2; 1) là giống nhau (chỉ đếm 21 kết quả).<br>✅ <b>Đúng:</b> Hai xúc xắc phân biệt nên (1; 2) khác (2; 1), có đủ <code>6 × 6 = 36</code> kết quả.',
    mini: [
      () => Q('Gieo đồng thời hai con xúc xắc. Không gian mẫu có bao nhiêu kết quả?', 36, '6·6 = 36 kết quả.'),
      () => Q('Tung đồng thời 3 đồng xu cân đối. Không gian mẫu có bao nhiêu kết quả?', 8, '2·2·2 = 8 kết quả.'),
    ],
  },
  '9-26': {
    th: [
      `Nếu các kết quả của phép thử đồng khả năng: <code>P(A) = ${frac('n(A)', 'n(Ω)')}</code>.`,
      '3 bước: Mô tả không gian mẫu đếm n(Ω) → Liệt kê kết quả thuận lợi n(A) → Chia tỉ số.',
    ],
    ex: ['Tung 2 đồng xu. Tính xác suất "có ít nhất 1 mặt ngửa".', 'Ω = {SS, SN, NS, NN} (4); A = {SN, NS, NN} (3) ⇒ P = <b>¾</b>.'],
    err: '❌ <b>Sai:</b> Đếm sót phần tử khi liệt kê không gian mẫu hoặc kết quả thuận lợi.<br>✅ <b>Đúng:</b> Dùng bảng hoặc sơ đồ cây để liệt kê có hệ thống.',
    mini: [
      () => { const a = ri(2, 6), b = ri(2, 6); return Q(`Lớp có ${a} nam, ${b} nữ. Chọn 1 bạn, xác suất chọn được bạn nữ là bao nhiêu (nhập a/b)?`, b / (a + b), `P = ${fr(b, a + b)}.`); },
      () => Q('Tung 2 đồng xu cân đối. Tính xác suất để hai mặt giống nhau.', 0.5, '{SS, NN} có 2/4 = 1/2 = 0,5.'),
    ],
  },
  '9-27': {
    th: [
      '<b>Góc nội tiếp</b> có đỉnh nằm trên đường tròn và hai cạnh chứa hai dây cung.',
      'Số đo góc nội tiếp bằng <b>nửa số đo cung bị chắn</b> (và bằng nửa góc ở tâm cùng chắn cung đó).',
      'Góc nội tiếp chắn nửa đường tròn là <b>góc vuông (90°)</b>.',
    ],
    ex: ['Góc nội tiếp ∠AMB chắn cung AB = 110°. Tính ∠AMB và góc ở tâm ∠AOB.', '∠AMB = 110° : 2 = <b>55°</b>; ∠AOB = <b>110°</b>.'],
    err: '❌ <b>Sai:</b> Nhầm góc nội tiếp bằng đúng số đo cung bị chắn.<br>✅ <b>Đúng:</b> Góc ở tâm mới bằng số đo cung; góc nội tiếp chỉ bằng <b>một nửa</b>.',
    mini: [
      () => { const a = 2 * ri(20, 70); return Q(`Cung AB có số đo ${a}°. Góc nội tiếp chắn cung AB bằng bao nhiêu độ?`, a / 2, `${a}° : 2 = ${a / 2}°.`); },
      () => Q('Góc nội tiếp chắn nửa đường tròn có số đo bằng bao nhiêu độ?', 90, 'Nửa đường tròn là 180°, góc nội tiếp chắn nó bằng 180° : 2 = 90°.'),
    ],
  },
  '9-28': {
    th: [
      '<b>Đường tròn ngoại tiếp tam giác:</b> đi qua 3 đỉnh, tâm là giao điểm 3 đường trung trực. Trong tam giác vuông, tâm là <b>trung điểm cạnh huyền</b>, R = cạnh huyền / 2.',
      '<b>Đường tròn nội tiếp tam giác:</b> tiếp xúc 3 cạnh, tâm là giao điểm 3 đường phân giác trong.',
    ],
    ex: ['Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Tính bán kính đường tròn ngoại tiếp.', 'Cạnh huyền = √(6² + 8²) = 10 cm ⇒ R = 10 : 2 = <b>5 cm</b>.'],
    err: '❌ <b>Sai:</b> Nhầm tâm đường tròn ngoại tiếp (trung trực) với tâm đường tròn nội tiếp (phân giác).<br>✅ <b>Đúng:</b> Ngoại tiếp → trung trực (cách đều 3 đỉnh); Nội tiếp → phân giác (cách đều 3 cạnh).',
    mini: [
      () => { const [a, b, c] = pick(TRIPLES.slice(0, 4)); return Q(`Tam giác vuông cạnh góc vuông ${a} cm, ${b} cm. Tính bán kính đường tròn ngoại tiếp (cm).`, c / 2, `Cạnh huyền ${c} cm ⇒ R = ${fm(c / 2)} cm.`); },
      () => MC('Tâm đường tròn nội tiếp tam giác là giao điểm ba đường nào?', ['Phân giác trong', 'Trung trực', 'Trung tuyến', 'Đường cao'], 'Tâm nội tiếp cách đều 3 cạnh → giao điểm 3 phân giác.'),
    ],
  },
  '9-29': {
    th: [
      '<b>Tứ giác nội tiếp:</b> 4 đỉnh nằm trên một đường tròn.',
      'Tính chất & dấu hiệu: Tổng hai góc đối bằng <b>180°</b> (<code>∠A + ∠C = ∠B + ∠D = 180°</code>).',
    ],
    ex: ['Tứ giác ABCD nội tiếp có ∠A = 75°, ∠B = 100°. Tính ∠C và ∠D.', '∠C = 180° − 75° = <b>105°</b>; ∠D = 180° − 100° = <b>80°</b>.'],
    err: '❌ <b>Sai:</b> Lấy hai góc kề nhau cộng bằng 180° thay vì hai góc đối diện.<br>✅ <b>Đúng:</b> Trong tứ giác nội tiếp ABCD, hai cặp góc đối là (A, C) và (B, D).',
    mini: [
      () => { const a = ri(55, 125); return Q(`Tứ giác ABCD nội tiếp có ∠A = ${a}°. Tính ∠C (độ).`, 180 - a, `180° − ${a}° = ${180 - a}°.`); },
      () => MC('Hình nào sau đây KHÔNG luôn nội tiếp được đường tròn?', ['Hình bình hành', 'Hình chữ nhật', 'Hình vuông', 'Hình thang cân'], 'Hình bình hành nói chung có góc đối không bù nhau.'),
    ],
  },
  '9-30': {
    th: [
      '<b>Đa giác đều n cạnh:</b> tất cả các cạnh bằng nhau và các góc bằng nhau.',
      `Số đo mỗi góc của n-giác đều: <code>${frac('(n − 2)·180°', 'n')}</code>. Góc quay nhỏ nhất giữ nguyên hình: <code>${frac('360°', 'n')}</code>.`,
    ],
    ex: ['Tính số đo mỗi góc của ngũ giác đều (n = 5).', '(5 − 2)·180° : 5 = 540° : 5 = <b>108°</b>.'],
    err: '❌ <b>Sai:</b> Quên chia cho n hoặc dùng công thức tổng góc n·180°.<br>✅ <b>Đúng:</b> Tổng góc trong là <code>(n − 2)·180°</code>; mỗi góc đều chia cho n.',
    mini: [
      () => { const n = pick([5, 6, 8, 9, 10]); return Q(`Mỗi góc của đa giác đều ${n} cạnh bằng bao nhiêu độ?`, ((n - 2) * 180) / n, `(${n} − 2)·180° : ${n} = ${((n - 2) * 180) / n}°.`); },
      () => { const n = pick([5, 6, 8, 9, 12]); return Q(`Phép quay tâm O góc nhỏ nhất bao nhiêu độ (dương) biến đa giác đều ${n} cạnh thành chính nó?`, 360 / n, `360° : ${n} = ${360 / n}°.`); },
    ],
  },
  '9-31': {
    th: [
      '<b>Hình trụ</b> (bán kính đáy r, cao h): <code>S_xq = 2πrh</code>; <code>S_tp = 2πrh + 2πr²</code>; <code>V = πr²h</code>.',
      '<b>Hình nón</b> (bán kính đáy r, cao h, đường sinh l = √(r² + h²)): <code>S_xq = πrl</code>; <code>V = ⅓πr²h</code>.',
    ],
    ex: ['Hình nón r = 3 cm, h = 4 cm. Tính đường sinh l và V.', 'l = √(3² + 4²) = <b>5 cm</b>; V = ⅓π·3²·4 = <b>12π cm³</b>.'],
    err: '❌ <b>Sai:</b> Lấy đường kính thay cho bán kính, hoặc quên ⅓ trong thể tích hình nón.<br>✅ <b>Đúng:</b> Kiểm tra kỹ đề cho đường kính d hay bán kính r (r = d/2).',
    mini: [
      () => { const r = ri(2, 6), h = ri(3, 8); return PI(`Tính thể tích hình trụ bán kính r = ${r} cm, cao h = ${h} cm.`, r * r * h, `V = π·${r}²·${h} = ${r * r * h}π cm³.`); },
      () => { const r = ri(2, 5), h = 3 * ri(1, 4); return PI(`Tính thể tích hình nón bán kính r = ${r} cm, cao h = ${h} cm.`, (r * r * h) / 3, `V = ⅓π·${r}²·${h} = ${(r * r * h) / 3}π cm³.`); },
    ],
  },
  '9-32': {
    th: [
      `<b>Hình cầu</b> bán kính R: Diện tích mặt cầu <code>S = 4πR²</code>; Thể tích <code>V = ${frac('4', '3')}πR³</code>.`,
      'Mặt phẳng cắt hình cầu qua tâm tạo ra <b>hình tròn lớn</b> bán kính R.',
    ],
    ex: ['Tính diện tích mặt cầu có đường kính 10 cm.', 'R = 10 : 2 = 5 cm ⇒ S = 4π·5² = <b>100π cm²</b>.'],
    err: '❌ <b>Sai:</b> Nhầm công thức diện tích mặt cầu <code>4πR²</code> thành <code>2πR²</code> hoặc dùng đường kính d thay R.<br>✅ <b>Đúng:</b> <code>S = 4πR² = πd²</code> và <code>V = ⁴⁄₃πR³</code>.',
    mini: [
      () => { const r = ri(2, 6); return PI(`Tính diện tích mặt cầu bán kính R = ${r} cm.`, 4 * r * r, `S = 4π·${r}² = ${4 * r * r}π cm².`); },
      () => { const r = 3 * ri(1, 3); return PI(`Tính thể tích hình cầu bán kính R = ${r} cm.`, (4 * r ** 3) / 3, `V = ⁴⁄₃π·${r}³ = ${(4 * r ** 3) / 3}π cm³.`); },
    ],
  },
};