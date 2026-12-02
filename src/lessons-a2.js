// Chi tiết bài Lớp 6 (6-23 đến 6-43)
import { fm, frac, gcd, lcm, ri, pick, shuffle, sq, p, fr, pfr, nz, Q, MC, sup, poly, nf, addSol } from './qkit.js';

export const LESSONS_A2 = {
  '6-23': {
    th: [
      `Phân số ${frac('a', 'b')} (a, b ∈ ℤ, b ≠ 0). Hai phân số bằng nhau: <code>${frac('a', 'b')} = ${frac('c', 'd')} ⇔ a·d = b·c</code>.`,
      'Tính chất cơ bản: nhân hoặc chia cả tử và mẫu với cùng một số nguyên khác 0 thì được phân số bằng nó.',
      'Rút gọn về phân số tối giản bằng cách chia cả tử và mẫu cho ƯCLN của chúng.',
    ],
    ex: [`Tìm x biết ${frac(3, 4)} = ${frac('x', 12)}.`, 'x·4 = 3·12 = 36 ⇒ <b>x = 9</b>.'],
    err: '❌ <b>Sai:</b> Cộng cả tử và mẫu với cùng một số để tìm phân số bằng nhau.<br>✅ <b>Đúng:</b> Chỉ được <b>nhân</b> hoặc <b>chia</b> cả tử và mẫu với cùng một số khác 0.',
    mini: [
      () => { const a = ri(2, 7), b = a + ri(1, 5), k = ri(2, 5); return Q(`Tìm x biết ${frac(a, b)} = ${frac('x', b * k)}.`, a * k, `Nhân cả tử và mẫu với ${k}: x = ${a}·${k} = ${a * k}.`); },
      () => { const g = ri(2, 6); return Q(`Rút gọn phân số ${frac(g * 3, g * 5)} về tối giản rồi nhập tử số.`, 3, `Chia cả tử và mẫu cho ${g} được ${frac(3, 5)}, tử số là 3.`); },
    ],
  },
  '6-24': {
    th: [
      'So sánh hai phân số: quy đồng về <b>cùng mẫu dương</b> rồi so sánh tử số.',
      'Phân số dương &gt; 0 &gt; phân số âm.',
      `Hỗn số dương: <code>q${frac('r', 'b')} = ${frac('q·b + r', 'b')}</code>.`,
    ],
    ex: [`Đổi hỗn số 2${frac(3, 4)} sang phân số.`, `2 + ${frac(3, 4)} = ${frac('2·4 + 3', 4)} = <b>${frac(11, 4)}</b>.`],
    err: '❌ <b>Sai:</b> Đổi hỗn số <code>2¾</code> bằng <code>(2·3+4)/4</code> hoặc quy đồng quên viết mẫu âm thành mẫu dương.<br>✅ <b>Đúng:</b> Lấy <code>phần nguyên × mẫu + tử</code> làm tử mới, giữ nguyên mẫu.',
    mini: [
      () => { const q = ri(1, 4), b = ri(3, 7), r = ri(1, b - 1); return Q(`Viết hỗn số ${q}${frac(r, b)} dưới dạng phân số (nhập a/b).`, (q * b + r) / b, `${q}${frac(r, b)} = ${frac(`${q}·${b} + ${r}`, b)} = ${frac(q * b + r, b)}.`); },
      () => MC(`So sánh ${frac(-3, 4)} và ${frac(1, 5)}:`, [`${frac(-3, 4)} < ${frac(1, 5)}`, `${frac(-3, 4)} > ${frac(1, 5)}`, `${frac(-3, 4)} = ${frac(1, 5)}`], 'Mọi phân số âm đều nhỏ hơn phân số dương.'),
    ],
  },
  '6-25': {
    th: [
      'Cùng mẫu: cộng (trừ) tử, <b>giữ nguyên mẫu</b>.',
      'Khác mẫu: quy đồng mẫu số dương (dùng BCNN của các mẫu) rồi cộng (trừ) tử.',
      `Trừ hai phân số: <code>${frac('a', 'b')} − ${frac('c', 'd')} = ${frac('a', 'b')} + (−${frac('c', 'd')})</code>.`,
    ],
    ex: [`Tính ${frac(2, 3)} − ${frac(1, 6)}.`, `${frac(4, 6)} − ${frac(1, 6)} = ${frac(3, 6)} = <b>${frac(1, 2)}</b>.`],
    err: '❌ <b>Sai:</b> Cộng tử với tử và cộng cả mẫu với mẫu: <code>1/2 + 1/3 = 2/5</code>.<br>✅ <b>Đúng:</b> Phải quy đồng mẫu trước: <code>3/6 + 2/6 = 5/6</code>.',
    mini: [
      () => { const [a, b] = nf(1, 5, 2, 5), [c, d] = nf(1, 5, 2, 5); return Q(`Tính ${fr(a, b)} + ${fr(c, d)} (nhập a/b).`, a / b + c / d, addSol(a, b, c, d, '+')); },
      () => { const b = ri(5, 9), a = ri(3, b - 1), c = ri(1, a - 1); return Q(`Tính ${frac(a, b)} − ${frac(c, b)} (nhập a/b).`, (a - c) / b, `Cùng mẫu: ${frac(`${a} − ${c}`, b)} = ${fr(a - c, b)}.`); },
    ],
  },
  '6-26': {
    th: [
      `<b>Nhân phân số:</b> <code>${frac('a', 'b')}·${frac('c', 'd')} = ${frac('a·c', 'b·d')}</code>.`,
      `<b>Chia phân số:</b> nhân với <b>nghịch đảo</b> của số chia: <code>${frac('a', 'b')} : ${frac('c', 'd')} = ${frac('a', 'b')}·${frac('d', 'c')}</code>.`,
    ],
    ex: [`Tính ${frac(3, 5)} : ${frac(9, 10)}.`, `${frac(3, 5)}·${frac(10, 9)} = ${frac(30, 45)} = <b>${frac(2, 3)}</b>.`],
    err: '❌ <b>Sai:</b> Khi chia lại lấy phân số thứ nhất nghịch đảo thay vì phân số thứ hai.<br>✅ <b>Đúng:</b> Giữ nguyên số bị chia, nhân với nghịch đảo của <b>số chia</b>.',
    mini: [
      () => { const [a, b] = nf(1, 7, 2, 7), [c, d] = nf(1, 7, 2, 7); return Q(`Tính ${fr(a, b)}·${fr(c, d)} (nhập a/b).`, (a * c) / (b * d), `${frac(a * c, b * d)} = ${fr(a * c, b * d)}.`); },
      () => { const [a, b] = nf(1, 6, 2, 6), [c, d] = nf(1, 6, 2, 6); return Q(`Tính ${fr(a, b)} : ${fr(c, d)} (nhập a/b).`, (a * d) / (b * c), `${fr(a, b)}·${fr(d, c)} = ${fr(a * d, b * c)}.`); },
    ],
  },
  '6-27': {
    th: [
      `<b>Bài toán 1:</b> Tìm ${frac('m', 'n')} của số b cho trước → làm phép <b>nhân</b>: <code>b·${frac('m', 'n')}</code>.`,
      `<b>Bài toán 2:</b> Tìm một số biết ${frac('m', 'n')} của nó bằng a → làm phép <b>chia</b>: <code>a : ${frac('m', 'n')}</code>.`,
    ],
    ex: [`⅔ số học sinh của lớp là 20 bạn. Lớp có bao nhiêu bạn?`, `Đây là bài toán 2: 20 : ⅔ = 20·³⁄₂ = <b>30 bạn</b>.`],
    err: '❌ <b>Sai:</b> Nhầm phép nhân và phép chia giữa hai dạng bài toán.<br>✅ <b>Đúng:</b> Biết tổng thể tìm phần → <b>nhân</b>; biết phần tìm tổng thể → <b>chia</b>.',
    mini: [
      () => { const n = ri(3, 7), m = ri(1, n - 1), b = n * ri(3, 10); return Q(`Tìm ${fr(m, n)} của ${b}.`, (b * m) / n, `${b}·${fr(m, n)} = ${(b * m) / n}.`); },
      () => { const n = ri(3, 6), m = ri(1, n - 1), x = n * ri(3, 8); return Q(`Biết ${fr(m, n)} một quãng đường dài ${(x * m) / n} km. Cả quãng đường dài bao nhiêu km?`, x, `${(x * m) / n} : ${fr(m, n)} = ${x} km.`); },
    ],
  },
  '6-28': {
    th: [
      'Phân số thập phân (mẫu 10, 100, 1000…) viết thành số thập phân: gồm phần số nguyên và phần thập phân ngăn cách bởi dấu phẩy.',
      'So sánh số thập phân âm: phần số dương lớn hơn thì số âm đó <b>nhỏ hơn</b>.',
    ],
    ex: [`Viết ${frac(-37, 100)} thành số thập phân.`, 'Mẫu 100 có 2 chữ số 0 ⇒ dịch dấu phẩy sang trái 2 chữ số: <b>−0,37</b>.'],
    err: '❌ <b>Sai:</b> Viết <code>7/100 = 0,7</code> hoặc cho rằng <code>−1,25 &gt; −1,2</code>.<br>✅ <b>Đúng:</b> <code>7/100 = 0,07</code> và <code>−1,25 &lt; −1,20</code>.',
    mini: [
      () => { const a = ri(1, 9); return Q(`Viết phân số ${frac(a, 100)} dưới dạng số thập phân.`, a / 100, `${frac(a, 100)} = 0,0${a}.`); },
      () => MC('So sánh −2,45 và −2,5:', ['−2,45 > −2,5', '−2,45 < −2,5', '−2,45 = −2,5'], 'Vì 2,45 < 2,5 nên −2,45 > −2,5.'),
    ],
  },
  '6-29': {
    th: [
      'Cộng, trừ số thập phân: đặt dấu phẩy thẳng cột rồi tính và áp dụng quy tắc dấu như số nguyên.',
      'Nhân hai số thập phân: nhân như số nguyên rồi đếm tổng số chữ số ở phần thập phân của cả hai thừa số để đặt dấu phẩy.',
    ],
    ex: ['Tính (−1,5)·0,4.', '15·4 = 60, có 2 chữ số thập phân ⇒ −0,60 = <b>−0,6</b>.'],
    err: '❌ <b>Sai:</b> Quên đếm chữ số thập phân của cả hai thừa số khi nhân, hoặc đặt nhầm vị trí dấu phẩy.<br>✅ <b>Đúng:</b> 0,2·0,3 = 0,06 (2 chữ số sau dấu phẩy), không phải 0,6.',
    mini: [
      () => { const a = ri(2, 9), b = ri(2, 9); return Q(`Tính: 0,${a}·0,${b}`, (a * b) / 100, `${a}·${b} = ${a * b}, tách 2 chữ số thập phân ⇒ ${fm((a * b) / 100, 2)}.`); },
      () => { const a = ri(12, 45) / 10, b = ri(11, 35) / 10; return Q(`Tính: ${fm(a)} + ${fm(b)}`, +(a + b).toFixed(2), `${fm(a)} + ${fm(b)} = ${fm(a + b)}.`); },
    ],
  },
  '6-30': {
    th: [
      '<b>Quy tắc làm tròn:</b> Xem chữ số ngay bên phải hàng làm tròn: nếu <b>≥ 5</b> thì tăng chữ số hàng làm tròn lên 1; nếu <b>&lt; 5</b> thì giữ nguyên.',
      'Các chữ số sau hàng làm tròn ở phần thập phân thì bỏ đi; ở phần nguyên thì thay bằng 0.',
    ],
    ex: ['Làm tròn 12,468 đến hàng phần mười.', 'Hàng phần mười là 4, chữ số bên phải là 6 ≥ 5 ⇒ tăng lên 5: <b>12,5</b>.'],
    err: '❌ <b>Sai:</b> Làm tròn dây chuyền từ phải sang trái (ví dụ 1,448 → 1,45 → 1,5).<br>✅ <b>Đúng:</b> Chỉ nhìn duy nhất chữ số ngay sát bên phải hàng cần làm tròn (4 &lt; 5 nên được 1,4).',
    mini: [
      () => { const x = ri(100, 999) / 100; const ans = Math.round(x * 10) / 10; return Q(`Làm tròn ${fm(x, 2)} đến hàng phần mười.`, ans, `Kết quả làm tròn đến hàng phần mười là ${fm(ans, 1)}.`); },
      () => { const x = ri(120, 480); const ans = Math.round(x / 10) * 10; return Q(`Làm tròn số ${x} đến hàng chục.`, ans, `Chữ số hàng đơn vị là ${x % 10} ${(x % 10) >= 5 ? '≥ 5 nên làm tròn lên' : '< 5 nên giữ nguyên'}: ${ans}.`); },
    ],
  },
  '6-31': {
    th: [
      `Tỉ số của a và b (cùng đơn vị): <code>a : b</code>. Tỉ số phần trăm: <code>${frac('a', 'b')}·100%</code>.`,
      `Tìm m% của b: <code>b·${frac('m', 100)}</code>. Tìm số biết m% của nó bằng a: <code>a : ${frac('m', 100)}</code>.`,
    ],
    ex: ['Một áo giá 200 000 đ được giảm 15%. Số tiền được giảm là bao nhiêu?', '200 000·15% = 200 000·0,15 = <b>30 000 đ</b>.'],
    err: '❌ <b>Sai:</b> Tính tỉ số hai đại lượng khác đơn vị mà không đổi (vd: 30 cm và 1 m).<br>✅ <b>Đúng:</b> Phải đổi về cùng đơn vị (30 cm : 100 cm = 3 : 10).',
    mini: [
      () => { const m = pick([10, 20, 25, 40]), b = pick([50, 80, 120, 200]); return Q(`Tìm ${m}% của ${b}.`, (b * m) / 100, `${b}·${m}/100 = ${(b * m) / 100}.`); },
      () => { const p1 = pick([20, 25, 50]), part = ri(5, 20); return Q(`Biết ${p1}% của một số là ${part}. Tìm số đó.`, (part * 100) / p1, `${part} : ${p1}% = ${part}·100/${p1} = ${(part * 100) / p1}.`); },
    ],
  },
  '6-32': {
    th: [
      'Điểm đặt tên bằng chữ cái in hoa (A, B, M…); đường thẳng bằng chữ cái thường (a, b, d…).',
      'Qua hai điểm phân biệt có <b>một và chỉ một</b> đường thẳng.',
      'Ba điểm cùng thuộc một đường thẳng gọi là ba điểm <b>thẳng hàng</b>.',
    ],
    ex: ['Cho 3 điểm không thẳng hàng A, B, C. Kẻ được bao nhiêu đường thẳng đi qua các cặp điểm?', 'Có 3 cặp (AB, BC, CA) ⇒ <b>3 đường thẳng</b>.'],
    err: '❌ <b>Sai:</b> Nghĩ hai đường thẳng song song có 1 điểm chung.<br>✅ <b>Đúng:</b> Hai đường thẳng phân biệt hoặc cắt nhau (1 điểm chung) hoặc song song (0 điểm chung).',
    mini: [
      () => MC('Qua hai điểm phân biệt vẽ được bao nhiêu đường thẳng?', ['1', '2', 'Vô số', '0'], 'Qua hai điểm phân biệt có duy nhất 1 đường thẳng.'),
      () => { const n = ri(4, 7); return Q(`Cho ${n} điểm phân biệt, không có 3 điểm nào thẳng hàng. Vẽ được bao nhiêu đường thẳng qua hai điểm?`, (n * (n - 1)) / 2, `${n}·(${n} − 1) : 2 = ${(n * (n - 1)) / 2} đường thẳng.`); },
    ],
  },
  '6-33': {
    th: [
      'Trong ba điểm thẳng hàng, có <b>một và chỉ một</b> điểm nằm giữa hai điểm còn lại.',
      'Điểm O trên đường thẳng xy chia đường thẳng thành hai tia <b>đối nhau</b> Ox và Oy.',
      'Khi viết tên tia luôn viết <b>tên gốc trước</b> (tia Ox có gốc là O).',
    ],
    ex: ['Trên tia Ox lấy A, B sao cho OA = 3 cm, OB = 7 cm. Điểm nào nằm giữa?', 'Vì A, B cùng thuộc tia Ox và OA &lt; OB (3 &lt; 7) nên <b>A nằm giữa O và B</b>.'],
    err: '❌ <b>Sai:</b> Đọc nhầm tia Ox thành tia xO hoặc cho rằng tia AB và tia BA là một.<br>✅ <b>Đúng:</b> Hai tia AB (gốc A) và BA (gốc B) khác gốc nên khác nhau.',
    mini: [
      () => MC('Tia MN có gốc là điểm nào?', ['Điểm M', 'Điểm N', 'Cả M và N', 'Trung điểm MN'], 'Chữ cái viết đầu tiên là gốc của tia: gốc M.'),
      () => { const n = ri(3, 7); return Q(`Lấy ${n} điểm phân biệt trên đường thẳng xy. Có tất cả bao nhiêu tia gốc thuộc các điểm đó và nằm trên xy?`, 2 * n, `Mỗi điểm tạo 2 tia đối nhau ⇒ ${n}·2 = ${2 * n} tia.`); },
    ],
  },
  '6-34': {
    th: [
      'Đoạn thẳng AB gồm hai đầu mút A, B và tất cả các điểm nằm giữa A và B.',
      '<b>Cộng đoạn thẳng:</b> Nếu điểm M nằm giữa hai điểm A và B thì <code>AM + MB = AB</code>.',
    ],
    ex: ['M nằm giữa A và B, AM = 4 cm, AB = 11 cm. Tính MB.', 'MB = AB − AM = 11 − 4 = <b>7 cm</b>.'],
    err: '❌ <b>Sai:</b> Tự ý dùng <code>AM + MB = AB</code> khi chưa biết M có nằm giữa A và B hay không.<br>✅ <b>Đúng:</b> Phải chỉ ra điểm nằm giữa trước rồi mới cộng độ dài.',
    mini: [
      () => { const ab = ri(10, 24), am = ri(2, ab - 2); return Q(`M nằm giữa A, B với AB = ${ab} cm, AM = ${am} cm. Tính MB (cm).`, ab - am, `MB = ${ab} − ${am} = ${ab - am} cm.`); },
      () => { const n = ri(4, 8); return Q(`Trên đường thẳng có ${n} điểm phân biệt. Có bao nhiêu đoạn thẳng?`, (n * (n - 1)) / 2, `${n}·${n - 1} : 2 = ${(n * (n - 1)) / 2}.`); },
    ],
  },
  '6-35': {
    th: [
      '<b>Trung điểm M</b> của đoạn thẳng AB thỏa mãn 2 điều kiện: (1) M nằm giữa A và B; (2) <code>MA = MB</code>.',
      'Công thức: <code>MA = MB = AB : 2</code> hay <code>AB = 2·MA</code>.',
    ],
    ex: ['I là trung điểm của đoạn CD dài 14 cm. Tính CI.', 'CI = CD : 2 = 14 : 2 = <b>7 cm</b>.'],
    err: '❌ <b>Sai:</b> Chỉ thấy <code>MA = MB</code> đã kết luận M là trung điểm AB (quên điều kiện M nằm giữa A, B — có thể tạo thành tam giác cân!).<br>✅ <b>Đúng:</b> Cần đủ cả 2 điều kiện: nằm giữa và cách đều.',
    mini: [
      () => { const ab = 2 * ri(3, 14); return Q(`M là trung điểm AB, AB = ${ab} cm. Tính AM (cm).`, ab / 2, `AM = ${ab} : 2 = ${ab / 2} cm.`); },
      () => { const am = ri(3, 12); return Q(`M là trung điểm AB, AM = ${am} cm. Tính AB (cm).`, 2 * am, `AB = 2·${am} = ${2 * am} cm.`); },
    ],
  },
  '6-36': {
    th: [
      '<b>Góc</b> là hình gồm hai tia chung gốc. Gốc chung là đỉnh, hai tia là hai cạnh. Kí hiệu <code>∠xOy</code> (đỉnh O viết ở giữa).',
      '<b>Góc bẹt</b> có hai cạnh là hai tia đối nhau.',
    ],
    ex: ['Cho hai tia đối nhau Ox, Oy. Góc ∠xOy là góc gì?', 'Là <b>góc bẹt</b>.'],
    err: '❌ <b>Sai:</b> Viết sai tên đỉnh vào đầu hoặc cuối (vd: đỉnh O lại viết ∠Oxy).<br>✅ <b>Đúng:</b> Chữ cái chỉ đỉnh luôn đứng ở giữa: ∠xOy.',
    mini: [
      () => MC('Trong kí hiệu ∠ABC, đỉnh của góc là:', ['Điểm B', 'Điểm A', 'Điểm C', 'Cạnh AC'], 'Chữ cái ở giữa là đỉnh góc: B.'),
      () => { const n = ri(3, 6); return Q(`Vẽ ${n} tia chung gốc phân biệt. Tạo được bao nhiêu góc?`, (n * (n - 1)) / 2, `${n}·${n - 1} : 2 = ${(n * (n - 1)) / 2} góc.`); },
    ],
  },
  '6-37': {
    th: [
      'Đơn vị đo góc là độ (°). Góc nhọn: <code>0° &lt; α &lt; 90°</code>; Góc vuông: <code>90°</code>; Góc tù: <code>90° &lt; α &lt; 180°</code>; Góc bẹt: <code>180°</code>.',
      'Cách đo góc: đặt tâm thước trùng đỉnh, một cạnh qua vạch 0°, đọc vạch ở cạnh kia.',
    ],
    ex: ['Góc 115° thuộc loại góc nào?', 'Vì 90° &lt; 115° &lt; 180° nên là <b>góc tù</b>.'],
    err: '❌ <b>Sai:</b> Đọc nhầm vòng số độ bên ngoài với vòng bên trong trên thước đo góc (vd: góc nhọn 50° lại đọc thành 130°).<br>✅ <b>Đúng:</b> Luôn đếm từ vạch 0° ứng với cạnh thứ nhất của góc.',
    mini: [
      () => { const d = pick([35, 90, 125, 180]); const t = d < 90 ? 'Góc nhọn' : d === 90 ? 'Góc vuông' : d < 180 ? 'Góc tù' : 'Góc bẹt'; return MC(`Góc ${d}° là góc gì?`, [t, ...['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'].filter((x) => x !== t)], `${d}° là ${t.toLowerCase()}.`); },
      () => Q('Góc vuông bằng bao nhiêu độ?', 90, 'Góc vuông có số đo 90°.'),
    ],
  },
  '6-38': {
    th: [
      'Dữ liệu gồm <b>số liệu</b> (dạng số) và dữ liệu không phải số (chữ, tên, màu sắc…).',
      'Thu thập dữ liệu bằng quan sát, phiếu hỏi, phỏng vấn, thí nghiệm. Cần kiểm tra tính hợp lí để loại bỏ số liệu bất thường.',
    ],
    ex: ['Trong dãy chiều cao (cm): 145, 152, 1500, 148, số nào không hợp lí?', '<b>1500 cm</b> (= 15 m) là không hợp lí đối với học sinh.'],
    err: '❌ <b>Sai:</b> Tin tưởng mọi dữ liệu ghi chép mà không đối chiếu đơn vị thực tế.<br>✅ <b>Đúng:</b> Luôn kiểm tra miền giá trị thực tế và đơn vị đo.',
    mini: [
      () => MC('Dữ liệu nào là số liệu?', ['Cân nặng (kg)', 'Tên tỉnh thành', 'Màu áo đồng phục', 'Tên môn học'], 'Cân nặng biểu diễn bằng số nên là số liệu.'),
      () => MC('Cân nặng học sinh lớp 6 nào không hợp lí?', ['380 kg', '38 kg', '42 kg', '35 kg'], '380 kg vượt quá thực tế cân nặng học sinh lớp 6.'),
    ],
  },
  '6-39': {
    th: [
      '<b>Bảng thống kê</b> sắp xếp dữ liệu theo hàng và cột.',
      '<b>Biểu đồ tranh</b> dùng biểu tượng; mỗi biểu tượng ứng với một số lượng nhất định (xem dòng chú thích).',
    ],
    ex: ['Mỗi biểu tượng ⭐ ứng với 5 bạn. Có 6 ngôi sao thì tương ứng bao nhiêu bạn?', '6·5 = <b>30 bạn</b>.'],
    err: '❌ <b>Sai:</b> Đếm số hình vẽ rồi kết luận luôn đó là số lượng mà quên nhân với giá trị quy đổi trong chú thích.<br>✅ <b>Đúng:</b> Số lượng = Số biểu tượng × Giá trị 1 biểu tượng.',
    mini: [
      () => { const k = pick([2, 5, 10]), n = ri(3, 9); return Q(`Mỗi biểu tượng 📘 ứng với ${k} quyển sách. Có ${n} biểu tượng là bao nhiêu quyển sách?`, k * n, `${n}·${k} = ${k * n} quyển.`); },
      () => Q('Mỗi biểu tượng 😊 ứng với 4 bạn. Cần mấy biểu tượng để biểu diễn 20 bạn?', 5, '20 : 4 = 5 biểu tượng.'),
    ],
  },
  '6-40': {
    th: [
      '<b>Biểu đồ cột</b> dùng các cột chữ nhật có chiều rộng bằng nhau; chiều cao cột biểu diễn số liệu tương ứng.',
      'Cách đọc: nhìn trục đứng để lấy giá trị từng cột, so sánh tìm lớn nhất, nhỏ nhất, hiệu hoặc tổng.',
    ],
    ex: ['Các cột điểm 8, 9, 10 có số học sinh là 12, 9, 4. Điểm nào nhiều học sinh nhất?', 'Điểm <b>8</b> nhiều nhất (12 bạn).'],
    err: '❌ <b>Sai:</b> Nhìn nhầm khoảng chia trên trục đứng (trục có thể chia bước 2, 5 hoặc 10 đơn vị).<br>✅ <b>Đúng:</b> Đọc kĩ vạch chia trục đứng trước khi xác định chiều cao cột.',
    mini: [
      () => { const a = ri(10, 20), b = ri(3, 9); return Q(`Biểu đồ cột có cột cao nhất là ${a} và cột thấp nhất là ${b}. Hiệu của chúng là bao nhiêu?`, a - b, `${a} − ${b} = ${a - b}.`); },
      () => { const a = ri(5, 12), b = ri(5, 12), c = ri(5, 12); return Q(`Số bạn thích 3 môn lần lượt là ${a}, ${b}, ${c}. Tổng số bạn là bao nhiêu?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c}.`); },
    ],
  },
  '6-41': {
    th: [
      '<b>Biểu đồ cột kép</b> ghép 2 cột cạnh nhau cho mỗi đối tượng để so sánh hai nhóm dữ liệu (vd: nam và nữ, năm nay và năm trước).',
      'Xem bảng chú giải màu sắc để phân biệt hai nhóm.',
    ],
    ex: ['Tại mục Toán, cột lớp 6A cao 18, lớp 6B cao 15. Lớp 6A nhiều hơn bao nhiêu?', '18 − 15 = <b>3 bạn</b>.'],
    err: '❌ <b>Sai:</b> Đọc nhầm màu giữa hai cột kề nhau.<br>✅ <b>Đúng:</b> Kiểm tra chú thích màu của từng cột trước khi đọc số.',
    mini: [
      () => { const a = ri(12, 25), b = ri(8, a - 1); return Q(`Biểu đồ cột kép ghi lớp 6A: ${a} bạn, lớp 6B: ${b} bạn. Lớp 6A nhiều hơn 6B bao nhiêu bạn?`, a - b, `${a} − ${b} = ${a - b} bạn.`); },
      () => { const a = ri(10, 20), b = ri(10, 20); return Q(`Cột nam là ${a}, cột nữ là ${b}. Tổng số học sinh được khảo sát ở mục này là bao nhiêu?`, a + b, `${a} + ${b} = ${a + b}.`); },
    ],
  },
  '6-42': {
    th: [
      '<b>Kết quả có thể</b> là mọi kết quả có thể xuất hiện khi thực hiện phép thử/trò chơi.',
      'Một <b>sự kiện</b> có thể xảy ra hoặc không xảy ra phụ thuộc vào kết quả nhận được.',
    ],
    ex: ['Gieo 1 con xúc xắc 6 mặt. Sự kiện "số chấm là số chẵn" xảy ra khi nào?', 'Khi mặt xuất hiện có số chấm là <b>2, 4 hoặc 6</b>.'],
    err: '❌ <b>Sai:</b> Liệt kê thiếu kết quả hoặc tính cả kết quả không có trong phép thử (vd: mặt 0 chấm ở xúc xắc).<br>✅ <b>Đúng:</b> Xúc xắc 6 mặt chỉ có các số từ 1 đến 6.',
    mini: [
      () => MC('Khi tung một đồng xu, có mấy kết quả có thể?', ['2', '1', '3', '4'], 'Có 2 kết quả: Sấp (S) hoặc Ngửa (N).'),
      () => { const n = ri(5, 12); return Q(`Hộp có ${n} thẻ ghi số từ 1 đến ${n}. Rút 1 thẻ, có bao nhiêu kết quả có thể?`, n, `Có ${n} kết quả từ 1 đến ${n}.`); },
    ],
  },
  '6-43': {
    th: [
      `<b>Xác suất thực nghiệm</b> của sự kiện A = <code>${frac('số lần A xảy ra', 'tổng số lần thực hiện')}</code>.`,
      'Giá trị này phụ thuộc vào kết quả từng đợt thí nghiệm thực tế (không cố định như xác suất lý thuyết).',
    ],
    ex: ['Gieo xúc xắc 40 lần, thấy mặt 6 chấm ra 7 lần. Tính xác suất thực nghiệm.', `${frac(7, 40)} = <b>0,175</b>.`],
    err: '❌ <b>Sai:</b> Viết ngược mẫu và tử (lấy tổng số lần chia cho số lần xảy ra) nên ra xác suất &gt; 1.<br>✅ <b>Đúng:</b> Xác suất luôn nằm từ 0 đến 1; tử là số lần sự kiện xảy ra, mẫu là tổng số lần thử.',
    mini: [
      () => { const N = pick([20, 25, 50]), k = ri(2, N - 2); return Q(`Tung đồng xu ${N} lần được ${k} lần mặt ngửa. Tính xác suất thực nghiệm (nhập phân số hoặc số thập phân).`, k / N, `${frac(k, N)} = ${fm(k / N, 2)}.`); },
      () => { const N = 20, k = ri(1, 9); return Q(`Bắn 20 phát trúng đích ${20 - k} lần. Xác suất thực nghiệm bắn TRƯỢT là bao nhiêu?`, k / 20, `Số lần trượt = 20 − ${20 - k} = ${k}. Xác suất = ${frac(k, 20)} = ${fm(k / 20, 2)}.`); },
    ],
  },

  // ===== LỚP 7 =====
};