// Chi tiết bài Lớp 7 (7-21 đến 7-37)
import { fm, frac, gcd, lcm, ri, pick, shuffle, sq, p, fr, pfr, nz, Q, MC, sup, poly, nf, addSol } from './qkit.js';

export const LESSONS_A4 = {
  '7-21': {
    th: [
      `<b>Tính chất dãy tỉ số bằng nhau:</b> ${frac('a', 'b')} = ${frac('c', 'd')} = ${frac('a + c', 'b + d')} = ${frac('a − c', 'b − d')} (các mẫu ≠ 0).`,
      'Mở rộng cho ba tỉ số bằng nhau để giải bài toán chia phần theo tỉ lệ.',
    ],
    ex: [`Tìm x, y biết ${frac('x', 2)} = ${frac('y', 5)} và x + y = 21.`, `${frac('x', 2)} = ${frac('y', 5)} = ${frac('x + y', '2 + 5')} = ${frac(21, 7)} = 3 ⇒ <b>x = 6, y = 15</b>.`],
    err: '❌ <b>Sai:</b> Cộng tử nhưng lại trừ mẫu (hoặc dùng <code>x·y</code> cộng thẳng như <code>x + y</code>).<br>✅ <b>Đúng:</b> Tử làm phép cộng/trừ thế nào thì mẫu phải làm đúng phép tính tương ứng như vậy.',
    mini: [
      () => { const a = ri(2, 5), b = a + ri(1, 4), k = ri(2, 6); return Q(`Biết ${frac('x', a)} = ${frac('y', b)} và x + y = ${k * (a + b)}. Tìm x.`, k * a, `${frac('x + y', a + b)} = ${k} ⇒ x = ${k}·${a} = ${k * a}.`); },
      () => { const a = ri(2, 4), b = a + ri(2, 5), k = ri(2, 6); return Q(`Biết ${frac('x', a)} = ${frac('y', b)} và y − x = ${k * (b - a)}. Tìm y.`, k * b, `${frac('y − x', b - a)} = ${k} ⇒ y = ${k}·${b} = ${k * b}.`); },
    ],
  },
  '7-22': {
    th: [
      '<code>y</code> <b>tỉ lệ thuận</b> với <code>x</code> theo hệ số k (k ≠ 0) nếu <code>y = k·x</code>.',
      `Tính chất: ${frac('y₁', 'x₁')} = ${frac('y₂', 'x₂')} = k; tỉ số hai giá trị bất kì của y bằng tỉ số hai giá trị tương ứng của x.`,
    ],
    ex: ['y tỉ lệ thuận với x; khi x = 4 thì y = 12. Tính y khi x = 7.', 'k = 12 : 4 = 3 ⇒ khi x = 7: y = 3·7 = <b>21</b>.'],
    err: '❌ <b>Sai:</b> Lấy x chia y để tìm k trong công thức <code>y = kx</code>.<br>✅ <b>Đúng:</b> y tỉ lệ thuận với x theo hệ số k thì <code>k = y/x</code>.',
    mini: [
      () => { const k = ri(2, 7), x1 = ri(2, 6), x2 = ri(3, 9); return Q(`y tỉ lệ thuận với x, khi x = ${x1} thì y = ${k * x1}. Tìm y khi x = ${x2}.`, k * x2, `k = ${k} ⇒ y = ${k}·${x2} = ${k * x2}.`); },
      () => MC('Nếu y = −3x thì y tỉ lệ thuận với x theo hệ số tỉ lệ:', ['−3', '3', '−1/3', '1/3'], 'Theo định nghĩa y = kx nên k = −3.'),
    ],
  },
  '7-23': {
    th: [
      '<code>y</code> <b>tỉ lệ nghịch</b> với <code>x</code> theo hệ số a (a ≠ 0) nếu <code>y = a/x</code> (hay <code>x·y = a</code>).',
      'Tính chất: <code>x₁·y₁ = x₂·y₂ = a</code>. Nếu x tăng n lần thì y giảm n lần.',
    ],
    ex: ['4 người làm xong việc trong 6 ngày. Hỏi 8 người làm xong trong mấy ngày?', 'Tỉ lệ nghịch: 4·6 = 8·x ⇒ x = 24 : 8 = <b>3 ngày</b>.'],
    err: '❌ <b>Sai:</b> Giải bài toán công nhân – số ngày theo tỉ lệ thuận (tăng người lại ra tăng ngày!).<br>✅ <b>Đúng:</b> Với cùng công việc, số người tăng thì số ngày giảm ⇒ dùng <code>x₁y₁ = x₂y₂</code>.',
    mini: [
      () => { const n1 = 6, d1 = ri(4, 8), n2 = 4; if ((n1 * d1) % n2 === 0) return Q(`${n1} máy bơm hút hết nước hồ trong ${d1} giờ. ${n2} máy bơm cùng loại hút hết trong mấy giờ?`, (n1 * d1) / n2, `Tỉ lệ nghịch: ${n1}·${d1} : ${n2} = ${(n1 * d1) / n2} giờ.`); return Q(`y tỉ lệ nghịch với x, khi x = 3 thì y = 8. Tính y khi x = 6.`, 4, `x·y = 24 ⇒ y = 24 : 6 = 4.`); },
      () => { const a = ri(12, 36); return Q(`Cho x·y = ${a}. Khi x = 2 thì y bằng bao nhiêu?`, a / 2, `y = ${a} : 2 = ${fm(a / 2)}.`); },
    ],
  },
  '7-24': {
    th: [
      '<b>Biểu thức đại số</b> chứa số, chữ (biến) và các phép toán.',
      'Tính giá trị biểu thức: thay giá trị cho trước của các biến vào biểu thức rồi tính theo thứ tự phép toán.',
    ],
    ex: ['Tính giá trị biểu thức A = 2x² − 3y tại x = −2, y = 5.', 'A = 2·(−2)² − 3·5 = 2·4 − 15 = 8 − 15 = <b>−7</b>.'],
    err: '❌ <b>Sai:</b> Khi thay số âm vào bình phương viết thiếu ngoặc (<code>−2² = −4</code> thay vì <code>(−2)² = 4</code>).<br>✅ <b>Đúng:</b> Luôn đặt số âm trong dấu ngoặc <code>( )</code> khi thay vào lũy thừa hoặc phép nhân.',
    mini: [
      () => { const x = -ri(1, 4), a = ri(2, 5); return Q(`Tính giá trị biểu thức ${a}x² − 1 tại x = ${fm(x)}.`, a * x * x - 1, `${a}·(${fm(x)})² − 1 = ${a * x * x} − 1 = ${a * x * x - 1}.`); },
      () => { const x = ri(1, 5), y = ri(1, 5); return Q(`Tính giá trị biểu thức 3x + 2y tại x = ${x}, y = ${y}.`, 3 * x + 2 * y, `3·${x} + 2·${y} = ${3 * x + 2 * y}.`); },
    ],
  },
  '7-25': {
    th: [
      '<b>Đa thức một biến</b> là tổng của những đơn thức của cùng một biến.',
      '<b>Bậc</b> của đa thức thu gọn (khác 0) là số mũ lớn nhất của biến; <b>hệ số cao nhất</b> là hệ số của hạng tử bậc cao nhất; <b>hệ số tự do</b> là hạng tử bậc 0.',
      '<code>a</code> là <b>nghiệm</b> của P(x) nếu <code>P(a) = 0</code>.',
    ],
    ex: ['Tìm bậc, hệ số cao nhất và hệ số tự do của P(x) = 3x⁴ − 5x² + 7.', 'Bậc <b>4</b>, hệ số cao nhất <b>3</b>, hệ số tự do <b>7</b>.'],
    err: '❌ <b>Sai:</b> Chưa thu gọn đa thức đã đọc bậc (vd: <code>2x³ − 2x³ + x</code> bậc là 1 chứ không phải 3!).<br>✅ <b>Đúng:</b> Phải thu gọn đa thức trước khi xác định bậc.',
    mini: [
      () => { const x0 = nz(-6, 6), a = nz(-4, 4); return Q(`Tìm nghiệm của đa thức P(x) = ${poly([[a, 1], [-a * x0, 0]])}.`, x0, `${poly([[a, 1], [-a * x0, 0]])} = 0 ⇒ x = ${fm(x0)}.`); },
      () => { const d = ri(3, 7); return Q(`Đa thức P(x) = 5x${sup(d)} − 2x² + 1 có bậc là bao nhiêu?`, d, `Số mũ lớn nhất của x là ${d}.`); },
    ],
  },
  '7-26': {
    th: [
      'Cộng (trừ) hai đa thức một biến: bỏ ngoặc (nhớ đổi dấu khi có dấu "−" trước ngoặc) rồi nhóm các hạng tử <b>cùng bậc</b> để thu gọn.',
    ],
    ex: ['Cho P(x) = 3x² + 2x − 1, Q(x) = x² − 2x + 5. Tính P(x) − Q(x).', '(3x² − x²) + (2x + 2x) + (−1 − 5) = <b>2x² + 4x − 6</b>.'],
    err: '❌ <b>Sai:</b> Khi trừ đa thức <code>P − Q</code> chỉ đổi dấu hạng tử đầu của Q mà quên đổi dấu các hạng tử sau.<br>✅ <b>Đúng:</b> Đặt Q trong ngoặc rồi đổi dấu <b>tất cả</b> hạng tử của Q.',
    mini: [
      () => { const a = ri(2, 6), b = ri(1, 5); return Q(`Cho P(x) = ${a}x² + 3x và Q(x) = ${b}x² − x. Tìm hệ số của x² trong P(x) − Q(x).`, a - b, `${a}x² − ${b}x² = ${a - b}x².`); },
      () => { const a = ri(2, 7), b = ri(1, 6); return Q(`Cho P(x) = x + ${a} và Q(x) = 2x − ${b}. Tính hệ số tự do của P(x) + Q(x).`, a - b, `${a} + (−${b}) = ${a - b}.`); },
    ],
  },
  '7-27': {
    th: [
      'Nhân đơn thức với đa thức: <code>A·(B + C) = A·B + A·C</code>.',
      'Nhân đa thức với đa thức: nhân mỗi hạng tử của đa thức thứ nhất với từng hạng tử của đa thức thứ hai rồi cộng các tích và thu gọn.',
    ],
    ex: ['Thu gọn (x + 2)(x − 5).', 'x² − 5x + 2x − 10 = <b>x² − 3x − 10</b>.'],
    err: '❌ <b>Sai:</b> Chỉ nhân số đầu với số đầu và số cuối với số cuối: <code>(x + 2)(x − 5) = x² − 10</code>.<br>✅ <b>Đúng:</b> Phải nhân đủ 4 cặp tích rồi rút gọn các hạng tử cùng bậc.',
    mini: [
      () => { const m = nz(-5, 5), n = nz(-5, 5); return Q(`Khai triển (x ${m < 0 ? '−' : '+'} ${Math.abs(m)})(x ${n < 0 ? '−' : '+'} ${Math.abs(n)}) = x² + bx + c. Tìm hệ số b.`, m + n, `b = ${fm(m)} + ${p(n)} = ${fm(m + n)}.`); },
      () => { const a = ri(2, 5), b = ri(1, 6); return Q(`Thu gọn ${a}x(x + ${b}) − ${a}x². Tìm hệ số của x.`, a * b, `${a}x² + ${a * b}x − ${a}x² = ${a * b}x.`); },
    ],
  },
  '7-28': {
    th: [
      `Chia đơn thức: <code>(a·x${sup('m')}) : (b·x${sup('n')}) = ${frac('a', 'b')}x${sup('m−n')}</code> (m ≥ n, b ≠ 0).`,
      'Chia đa thức cho đa thức: đặt tính chia theo lũy thừa giảm dần của x; ta luôn viết được <code>A = B·Q + R</code> với bậc của R nhỏ hơn bậc của B.',
    ],
    ex: ['Chia (x² − 5x + 6) cho (x − 2).', 'x² − 5x + 6 = (x − 2)(x − 3) ⇒ thương là <b>x − 3</b>, dư 0.'],
    err: '❌ <b>Sai:</b> Trong bước đặt tính chia đa thức, trừ hai dòng nhưng quên đổi dấu hạng tử phía sau.<br>✅ <b>Đúng:</b> Viết rõ dấu trừ cho cả biểu thức khi hạ bước trừ.',
    mini: [
      () => { const r1 = ri(1, 5), r2 = ri(2, 6); return Q(`Thực hiện phép chia (x² − ${r1 + r2}x + ${r1 * r2}) : (x − ${r1}) được thương là x + k. Tìm k.`, -r2, `(x − ${r1})(x − ${r2}) : (x − ${r1}) = x − ${r2} ⇒ k = −${r2}.`); },
      () => { const b = ri(2, 5), q = ri(2, 6); return Q(`(${b * q}x⁴) : (${b}x²) = kx². Tìm k.`, q, `${b * q} : ${b} = ${q}.`); },
    ],
  },
  '7-29': {
    th: [
      '<b>Biến cố chắc chắn:</b> luôn xảy ra trong mọi lần thử.',
      '<b>Biến cố không thể:</b> không bao giờ xảy ra.',
      '<b>Biến cố ngẫu nhiên:</b> có thể xảy ra hoặc không xảy ra.',
    ],
    ex: ['Gieo 1 xúc xắc. "Số chấm &gt; 6" và "Số chấm ≤ 6" là biến cố gì?', '"&gt; 6" là biến cố <b>không thể</b>; "≤ 6" là biến cố <b>chắc chắn</b>.'],
    err: '❌ <b>Sai:</b> Nhầm biến cố hiếm gặp thành biến cố không thể.<br>✅ <b>Đúng:</b> Chỉ khi khả năng bằng 0 tuyệt đối mới là biến cố không thể.',
    mini: [
      () => MC('"Gieo xúc xắc được mặt có số chấm là 7" là:', ['Biến cố không thể', 'Biến cố chắc chắn', 'Biến cố ngẫu nhiên'], 'Xúc xắc chỉ có mặt 1..6.'),
      () => MC('"Tung 1 đồng xu được mặt ngửa" là:', ['Biến cố ngẫu nhiên', 'Biến cố chắc chắn', 'Biến cố không thể'], 'Có thể ra sấp hoặc ngửa.'),
    ],
  },
  '7-30': {
    th: [
      `Nếu các kết quả của phép thử là đồng khả năng (n kết quả) thì mỗi kết quả có xác suất <code>${frac(1, 'n')}</code>.`,
      'Biến cố chắc chắn có xác suất <b>1</b>; biến cố không thể có xác suất <b>0</b>.',
    ],
    ex: ['Chọn ngẫu nhiên 1 ngày trong tuần. Xác suất chọn đúng Chủ nhật là bao nhiêu?', 'Có 7 ngày khả năng như nhau ⇒ P = <b>¹⁄₇</b>.'],
    err: '❌ <b>Sai:</b> Tính ra xác suất âm hoặc lớn hơn 1.<br>✅ <b>Đúng:</b> Xác suất của mọi biến cố luôn thỏa mãn <code>0 ≤ P ≤ 1</code>.',
    mini: [
      () => { const n = ri(4, 10); return Q(`Hộp có ${n} thẻ ghi số từ 1 đến ${n}. Xác suất rút được thẻ số 1 là bao nhiêu (nhập 1/${n})?`, 1 / n, `P = ${frac(1, n)}.`); },
      () => Q('Biến cố chắc chắn có xác suất bằng bao nhiêu?', 1, 'Biến cố chắc chắn luôn có xác suất bằng 1.'),
    ],
  },
  '7-31': {
    th: [
      'Trong một tam giác: góc đối diện với <b>cạnh lớn hơn</b> là <b>góc lớn hơn</b>, và ngược lại.',
      'Hệ quả: Trong tam giác vuông, cạnh huyền là cạnh lớn nhất; trong tam giác tù, cạnh đối diện góc tù là lớn nhất.',
    ],
    ex: ['ΔABC có AB = 5 cm, BC = 8 cm, AC = 6 cm. Góc nào lớn nhất?', 'Cạnh lớn nhất là BC (8 cm) ⇒ góc đối diện là <b>∠A lớn nhất</b>.'],
    err: '❌ <b>Sai:</b> Nhầm cạnh AB đối diện với ∠A hoặc ∠B.<br>✅ <b>Đúng:</b> Trong ΔABC, cạnh AB đối diện đỉnh còn lại là <b>∠C</b>.',
    mini: [
      () => MC('ΔABC có AB = 4 cm, BC = 7 cm, AC = 6 cm. Góc nào NHỎ NHẤT?', ['∠C', '∠A', '∠B'], 'Cạnh nhỏ nhất là AB (4 cm) đối diện với ∠C.'),
      () => MC('Trong tam giác vuông, cạnh lớn nhất là:', ['Cạnh huyền', 'Cạnh góc vuông nhỏ hơn', 'Đường cao', 'Không xác định'], 'Góc 90° là góc lớn nhất nên cạnh đối diện (cạnh huyền) lớn nhất.'),
    ],
  },
  '7-32': {
    th: [
      'Từ điểm A ngoài đường thẳng d: đường vuông góc AH là <b>ngắn nhất</b> trong mọi đường nối A tới một điểm thuộc d.',
      'So sánh hai đường xiên: đường xiên nào có <b>hình chiếu lớn hơn</b> thì lớn hơn, và ngược lại.',
    ],
    ex: ['Từ A kẻ AH ⊥ d và hai đường xiên AB, AC với HB = 3 cm, HC = 5 cm. So sánh AB và AC.', 'Vì HB &lt; HC nên <b>AB &lt; AC</b> (hình chiếu lớn hơn thì đường xiên lớn hơn).'],
    err: '❌ <b>Sai:</b> Cho rằng đường xiên có thể ngắn hơn đường vuông góc.<br>✅ <b>Đúng:</b> Đường vuông góc luôn ngắn hơn mọi đường xiên.',
    mini: [
      () => MC('Từ điểm A ngoài đường thẳng d kẻ đường vuông góc AH và đường xiên AB (B ≠ H). Khẳng định nào đúng?', ['AH < AB', 'AH > AB', 'AH = AB', 'AH = 2AB'], 'Đường vuông góc ngắn hơn mọi đường xiên.'),
      () => MC('Biết hình chiếu HB = 6 cm, HC = 4 cm. So sánh hai đường xiên AB và AC:', ['AB > AC', 'AB < AC', 'AB = AC'], 'HB > HC ⇒ AB > AC.'),
    ],
  },
  '7-33': {
    th: [
      '<b>Bất đẳng thức tam giác:</b> Tổng độ dài hai cạnh bất kì luôn lớn hơn độ dài cạnh còn lại: <code>|b − c| &lt; a &lt; b + c</code>.',
      'Mẹo kiểm tra 3 đoạn thẳng: chỉ cần kiểm tra <b>tổng 2 cạnh nhỏ nhất &gt; cạnh lớn nhất</b>.',
    ],
    ex: ['Ba đoạn 3 cm, 4 cm, 7 cm có lập thành tam giác không?', '3 + 4 = 7 (không lớn hơn 7) ⇒ <b>Không</b>.'],
    err: '❌ <b>Sai:</b> Thấy <code>3 + 7 &gt; 4</code> rồi kết luận lập được tam giác (kiểm tra sai cặp cạnh).<br>✅ <b>Đúng:</b> Luôn lấy <b>hai cạnh nhỏ nhất</b> cộng lại so sánh với cạnh lớn nhất.',
    mini: [
      () => MC('Bộ ba độ dài nào lập thành một tam giác?', ['4 cm; 5 cm; 6 cm', '2 cm; 3 cm; 5 cm', '1 cm; 3 cm; 6 cm', '2 cm; 4 cm; 7 cm'], '4 + 5 = 9 > 6.'),
      () => { const a = ri(3, 7), b = ri(4, 8); return Q(`Tam giác có hai cạnh ${a} cm và ${b} cm. Độ dài lớn nhất có thể (là số nguyên, cm) của cạnh thứ ba là bao nhiêu?`, a + b - 1, `Cạnh thứ ba < ${a} + ${b} = ${a + b} ⇒ lớn nhất là ${a + b - 1} cm.`); },
    ],
  },
  '7-34': {
    th: [
      'Ba <b>đường trung tuyến</b> đồng quy tại <b>trọng tâm G</b>; G cách mỗi đỉnh bằng <b>⅔</b> độ dài trung tuyến đi qua đỉnh đó: <code>AG = ⅔AM</code>, <code>GM = ⅓AM</code>.',
      'Ba <b>đường phân giác</b> đồng quy tại một điểm cách đều <b>ba cạnh</b> của tam giác.',
    ],
    ex: ['Trọng tâm G, trung tuyến AM = 12 cm. Tính AG và GM.', 'AG = ⅔·12 = <b>8 cm</b>; GM = 12 − 8 = <b>4 cm</b>.'],
    err: '❌ <b>Sai:</b> Nhầm tỉ số <code>AG = ½AM</code> hoặc nhầm tâm phân giác (cách đều 3 cạnh) với tâm trung trực (cách đều 3 đỉnh).<br>✅ <b>Đúng:</b> Trọng tâm chia trung tuyến theo tỉ lệ 2 : 1 tính từ đỉnh (<code>AG = 2GM</code>).',
    mini: [
      () => { const k = ri(2, 6); return Q(`G là trọng tâm ΔABC, trung tuyến AM = ${3 * k} cm. Tính AG (cm).`, 2 * k, `AG = ⅔·${3 * k} = ${2 * k} cm.`); },
      () => MC('Giao điểm ba đường phân giác của tam giác có tính chất gì?', ['Cách đều ba cạnh', 'Cách đều ba đỉnh', 'Là trọng tâm', 'Là trực tâm'], 'Điểm đồng quy ba đường phân giác cách đều ba cạnh.'),
    ],
  },
  '7-35': {
    th: [
      'Ba <b>đường trung trực</b> đồng quy tại một điểm cách đều <b>ba đỉnh</b> (tâm đường tròn ngoại tiếp).',
      'Ba <b>đường cao</b> đồng quy tại <b>trực tâm H</b>.',
    ],
    ex: ['Trong tam giác vuông, trực tâm nằm ở đâu?', 'Nằm ngay tại <b>đỉnh góc vuông</b> (vì hai cạnh góc vuông chính là hai đường cao).'],
    err: '❌ <b>Sai:</b> Nghĩ trực tâm lúc nào cũng nằm bên trong tam giác.<br>✅ <b>Đúng:</b> Với tam giác tù, trực tâm nằm ngoài tam giác; với tam giác vuông, trực tâm trùng đỉnh góc vuông.',
    mini: [
      () => MC('Giao điểm ba đường trung trực của tam giác:', ['Cách đều ba đỉnh', 'Cách đều ba cạnh', 'Gọi là trực tâm', 'Gọi là trọng tâm'], 'Mọi điểm trên trung trực cách đều 2 đầu mút ⇒ giao điểm cách đều 3 đỉnh.'),
      () => MC('Giao điểm ba đường cao của tam giác gọi là:', ['Trực tâm', 'Trọng tâm', 'Tâm nội tiếp', 'Tâm ngoại tiếp'], 'Ba đường cao đồng quy tại trực tâm.'),
    ],
  },
  '7-36': {
    th: [
      '<b>Hình hộp chữ nhật</b> (a, b, c): 6 mặt, 8 đỉnh, 12 cạnh. <code>S_xq = 2(a + b)·c</code>; <code>S_tp = S_xq + 2ab</code>; <code>V = a·b·c</code>.',
      '<b>Hình lập phương</b> cạnh a: <code>S_xq = 4a²</code>; <code>S_tp = 6a²</code>; <code>V = a³</code>.',
    ],
    ex: ['Bể cá hình hộp chữ nhật 6 dm × 4 dm × 5 dm chứa được tối đa bao nhiêu lít nước?', 'V = 6·4·5 = 120 dm³ = <b>120 lít</b> (vì 1 dm³ = 1 lít).'],
    err: '❌ <b>Sai:</b> Quên <code>1 dm³ = 1 lít</code> hoặc nhầm giữa diện tích xung quanh (4 mặt) với toàn phần (6 mặt).<br>✅ <b>Đúng:</b> Khi làm bài thực tế bể không nắp thì chỉ cộng 1 diện tích đáy.',
    mini: [
      () => { const a = ri(2, 6), b = ri(2, 5), c = ri(2, 5); return Q(`Tính thể tích hình hộp chữ nhật ${a} cm × ${b} cm × ${c} cm (cm³).`, a * b * c, `V = ${a}·${b}·${c} = ${a * b * c} cm³.`); },
      () => { const a = ri(2, 6); return Q(`Tính diện tích xung quanh hình lập phương cạnh ${a} cm (cm²).`, 4 * a * a, `S_xq = 4·${a}² = ${4 * a * a} cm².`); },
    ],
  },
  '7-37': {
    th: [
      '<b>Lăng trụ đứng tam giác, tứ giác:</b> hai đáy song song và bằng nhau; các mặt bên là hình chữ nhật.',
      'Công thức: <code>S_xq = C_đáy × h</code>; <code>V = S_đáy × h</code>.',
    ],
    ex: ['Lăng trụ đứng đáy tam giác vuông cạnh góc vuông 3 cm, 4 cm, cao 10 cm. Tính V.', 'S_đáy = ½·3·4 = 6 cm² ⇒ V = 6·10 = <b>60 cm³</b>.'],
    err: '❌ <b>Sai:</b> Quên chia 2 khi tính diện tích đáy tam giác hoặc hình thang.<br>✅ <b>Đúng:</b> Tính riêng <code>S_đáy</code> thật chính xác rồi mới nhân với chiều cao h.',
    mini: [
      () => { const S = ri(8, 25), h = ri(3, 8); return Q(`Lăng trụ đứng có diện tích đáy ${S} cm², chiều cao ${h} cm. Tính thể tích (cm³).`, S * h, `V = ${S}·${h} = ${S * h} cm³.`); },
      () => { const c = ri(10, 24), h = ri(3, 8); return Q(`Lăng trụ đứng có chu vi đáy ${c} cm, chiều cao ${h} cm. Tính diện tích xung quanh (cm²).`, c * h, `S_xq = ${c}·${h} = ${c * h} cm².`); },
    ],
  },
};