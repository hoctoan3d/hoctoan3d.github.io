// Chi tiết bài Lớp 7 (7-1 đến 7-20)
import { fm, frac, gcd, lcm, ri, pick, shuffle, sq, p, fr, pfr, nz, Q, MC, sup, poly, nf, addSol } from './qkit.js';

export const LESSONS_A3 = {
  '7-1': {
    th: [
      `<b>Số hữu tỉ</b> là số viết được dưới dạng phân số ${frac('a', 'b')} (a, b ∈ ℤ, b ≠ 0). Tập hợp kí hiệu là <code>ℚ</code>.`,
      'Quan hệ tập hợp: <code>ℕ ⊂ ℤ ⊂ ℚ</code>. Số đối của x là <code>−x</code>.',
      'So sánh hai số hữu tỉ: đưa về cùng mẫu dương rồi so sánh tử, hoặc chuyển sang số thập phân.',
    ],
    ex: [`So sánh −${frac(2, 3)} và −${frac(3, 5)}.`, `Quy đồng mẫu 15: −${frac(10, 15)} &lt; −${frac(9, 15)} ⇒ <b>−${frac(2, 3)} &lt; −${frac(3, 5)}</b>.`],
    err: '❌ <b>Sai:</b> Để mẫu âm rồi so sánh trực tiếp hai tử số.<br>✅ <b>Đúng:</b> Luôn viết phân số với <b>mẫu dương</b> trước khi so sánh tử.',
    mini: [
      () => MC('Khẳng định nào sai?', ['−3 ∉ ℚ', '0 ∈ ℚ', '−2,5 ∈ ℚ', 'ℤ ⊂ ℚ'], '−3 = −3/1 nên −3 ∈ ℚ.'),
      () => MC(`So sánh −${frac(1, 2)} và −${frac(1, 3)}:`, [`−${frac(1, 2)} < −${frac(1, 3)}`, `−${frac(1, 2)} > −${frac(1, 3)}`, `−${frac(1, 2)} = −${frac(1, 3)}`], '−3/6 < −2/6 nên −1/2 < −1/3.'),
    ],
  },
  '7-2': {
    th: [
      'Cộng, trừ, nhân, chia số hữu tỉ áp dụng quy tắc giống phân số kết hợp quy tắc dấu số nguyên.',
      'Phép cộng và phép nhân có tính chất giao hoán, kết hợp, phân phối của phép nhân đối với phép cộng.',
    ],
    ex: [`Tính −${frac(1, 2)} + ${frac(3, 4)}.`, `−${frac(2, 4)} + ${frac(3, 4)} = <b>${frac(1, 4)}</b>.`],
    err: '❌ <b>Sai:</b> Quên dấu âm khi quy đồng hoặc chia phân số quên nhân nghịch đảo.<br>✅ <b>Đúng:</b> Luôn kiểm tra dấu từng phân số ở mỗi bước biến đổi.',
    mini: [
      () => { const [a, b] = nf(-7, 7, 2, 6), [c, d] = nf(-7, 7, 2, 6); return Q(`Tính ${fr(a, b)} + ${pfr(c, d)}`, a / b + c / d, addSol(a, b, c, d, '+')); },
      () => { const [a, b] = nf(-5, 5, 2, 5), [c, d] = nf(1, 5, 2, 5); return Q(`Tính ${fr(a, b)}·${fr(c, d)}`, (a * c) / (b * d), `${fr(a * c, b * d)}.`); },
    ],
  },
  '7-3': {
    th: [
      `<code>x${sup('m')}·x${sup('n')} = x${sup('m+n')}</code>; <code>x${sup('m')} : x${sup('n')} = x${sup('m−n')}</code> (x ≠ 0, m ≥ n); <code>(x${sup('m')})${sup('n')} = x${sup('m·n')}</code>.`,
      'Lũy thừa bậc chẵn của số âm cho kết quả <b>dương</b>; bậc lẻ cho kết quả <b>âm</b>.',
    ],
    ex: ['Tính (−⅔)² và −(⅔)².', '(−⅔)² = <b>⁴⁄₉</b>; còn −(⅔)² = <b>−⁴⁄₉</b>.'],
    err: '❌ <b>Sai:</b> Nhầm <code>(x²)³ = x²⁺³ = x⁵</code> hoặc cho rằng <code>−2² = 4</code>.<br>✅ <b>Đúng:</b> Lũy thừa của lũy thừa thì <b>nhân</b> số mũ (<code>(x²)³ = x⁶</code>); <code>−2² = −4</code> còn <code>(−2)² = 4</code>.',
    mini: [
      () => { const a = -ri(2, 4), b = ri(3, 5); return Q(`Tính (${fr(a, b)})² (nhập a/b).`, (a / b) ** 2, `Mũ chẵn nên dương: ${fr(a * a, b * b)}.`); },
      () => { const m = ri(2, 4), n = ri(2, 4); return Q(`Viết ((0,5)${sup(m)})${sup(n)} = (0,5)${sup('?')}. Nhập số mũ.`, m * n, `Nhân hai số mũ: ${m}·${n} = ${m * n}.`); },
    ],
  },
  '7-4': {
    th: [
      'Thứ tự thực hiện phép tính trên ℚ giống trên ℤ: lũy thừa → nhân, chia → cộng, trừ; ngoặc <code>( ) → [ ] → { }</code>.',
      '<b>Quy tắc chuyển vế:</b> Chuyển một số hạng từ vế này sang vế kia của đẳng thức phải <b>đổi dấu</b> số hạng đó.',
    ],
    ex: [`Tìm x biết x − ${frac(2, 3)} = ${frac(1, 6)}.`, `Chuyển −⅔ sang vế phải thành +⅔: x = ${frac(1, 6)} + ${frac(2, 3)} = <b>${frac(5, 6)}</b>.`],
    err: '❌ <b>Sai:</b> Chuyển vế nhưng giữ nguyên dấu cũ.<br>✅ <b>Đúng:</b> Hễ qua dấu "=" là phải đổi "+" ↔ "−".',
    mini: [
      () => { const [a, b] = nf(-5, 5, 2, 5), [c, d] = nf(-5, 5, 2, 5); return Q(`Tìm x biết x + ${pfr(a, b)} = ${fr(c, d)}`, c / d - a / b, `x = ${fr(c, d)} − ${pfr(a, b)}. ${addSol(c, d, a, b, '−')}`); },
      () => Q('Tính ½ + ⅓·3', 1.5, 'Nhân trước: ⅓·3 = 1; rồi ½ + 1 = 3/2 = 1,5.'),
    ],
  },
  '7-5': {
    th: [
      'Phân số tối giản có mẫu dương: nếu mẫu <b>chỉ có ước nguyên tố 2 và 5</b> thì viết được thành số thập phân hữu hạn.',
      'Nếu mẫu có ước nguyên tố khác 2 và 5 (vd: 3, 7, 11…) thì là <b>số thập phân vô hạn tuần hoàn</b>, viết gọn chu kì trong ngoặc: 1/3 = 0,(3).',
    ],
    ex: [`Phân số ${frac(3, 12)} viết được thành số thập phân hữu hạn không?`, `Rút gọn trước: ${frac(3, 12)} = ${frac(1, 4)}. Mẫu 4 = 2² chỉ có ước 2 ⇒ <b>Có (= 0,25)</b>.`],
    err: '❌ <b>Sai:</b> Chưa rút gọn phân số đã kết luận (thấy 3/12 có mẫu 12 chia hết cho 3 tưởng vô hạn tuần hoàn!).<br>✅ <b>Đúng:</b> Phải <b>rút gọn về tối giản</b> trước khi phân tích mẫu.',
    mini: [
      () => MC('Phân số nào viết được thành số thập phân hữu hạn?', ['7/20', '5/12', '4/9', '1/7'], 'Mẫu 20 = 2²·5 chỉ chứa thừa số nguyên tố 2 và 5.'),
      () => MC('Viết 1/3 dưới dạng thập phân vô hạn tuần hoàn:', ['0,(3)', '0,3', '0,(333)', '0,33'], 'Chu kì lặp lại là 3 nên viết 0,(3).'),
    ],
  },
  '7-6': {
    th: [
      '<b>Số vô tỉ</b> là số viết được dưới dạng số thập phân vô hạn <b>không tuần hoàn</b> (vd: √2, √3, π).',
      '<b>Căn bậc hai số học</b> của số a ≥ 0 là số <b>x ≥ 0</b> sao cho <code>x² = a</code>, kí hiệu <code>√a</code>.',
    ],
    ex: ['Tính √49 và √0,25.', '√49 = <b>7</b> (vì 7 ≥ 0 và 7² = 49); √0,25 = <b>0,5</b>.'],
    err: '❌ <b>Sai:</b> Viết <code>√16 = ±4</code> hoặc tính <code>√0,9 = 0,3</code>.<br>✅ <b>Đúng:</b> Căn bậc hai số học luôn <b>không âm</b> (<code>√16 = 4</code>); <code>0,3² = 0,09</code> nên <code>√0,09 = 0,3</code>.',
    mini: [
      () => { const n = ri(3, 15); return Q(`Tính √${n * n}.`, n, `${n}² = ${n * n} và ${n} > 0 nên √${n * n} = ${n}.`); },
      () => { const n = ri(2, 9); return Q(`Tính √${fm((n * n) / 100, 2)}.`, n / 10, `${fm(n / 10)}² = ${fm((n * n) / 100, 2)}.`); },
    ],
  },
  '7-7': {
    th: [
      'Số hữu tỉ và số vô tỉ gọi chung là <b>số thực</b> (kí hiệu ℝ). Mỗi số thực ứng với đúng một điểm trên trục số.',
      '<b>Giá trị tuyệt đối |x|</b> là khoảng cách từ x đến 0: <code>|x| = x</code> nếu x ≥ 0; <code>|x| = −x</code> nếu x &lt; 0.',
    ],
    ex: ['Tính |−4,2| + √9.', '4,2 + 3 = <b>7,2</b>.'],
    err: '❌ <b>Sai:</b> Cho rằng <code>|−5| = −5</code> hoặc khi tìm <code>|x| = 5</code> chỉ lấy <code>x = 5</code>.<br>✅ <b>Đúng:</b> Giá trị tuyệt đối luôn ≥ 0; nếu <code>|x| = 5</code> thì <code>x = 5</code> hoặc <code>x = −5</code>.',
    mini: [
      () => { const a = -ri(2, 18) / 2, b = ri(2, 9); return Q(`Tính |${fm(a)}| + ${b}.`, Math.abs(a) + b, `|${fm(a)}| = ${fm(-a)} ⇒ ${fm(-a)} + ${b} = ${fm(Math.abs(a) + b)}.`); },
      () => MC('Nếu |x| = 7 thì giá trị của x là:', ['x = 7 hoặc x = −7', 'x = 7', 'x = −7', 'Không có x'], 'Cả 7 và −7 đều cách điểm 0 một khoảng bằng 7.'),
    ],
  },
  '7-8': {
    th: [
      '<b>Hai góc kề bù:</b> vừa kề nhau vừa bù nhau, có tổng bằng <b>180°</b>.',
      '<b>Hai góc đối đỉnh:</b> hai góc có mỗi cạnh của góc này là tia đối của một cạnh góc kia → <b>bằng nhau</b>.',
      '<b>Tia phân giác</b> của góc xOy là tia nằm giữa hai cạnh và chia góc thành hai góc bằng nhau.',
    ],
    ex: ['Hai đường thẳng cắt nhau tạo góc O₁ = 55°. Tính góc đối đỉnh O₃ và góc kề bù O₂.', 'O₃ = <b>55°</b> (đối đỉnh); O₂ = 180° − 55° = <b>125°</b> (kề bù).'],
    err: '❌ <b>Sai:</b> Cứ thấy hai góc có tổng 180° liền gọi là kề bù, hoặc cứ chung đỉnh là đối đỉnh.<br>✅ <b>Đúng:</b> Kề bù phải chung một cạnh và hai cạnh còn lại đối nhau.',
    mini: [
      () => { const a = ri(25, 150); return Q(`Hai góc kề bù, một góc bằng ${a}°. Tính góc kia (độ).`, 180 - a, `180° − ${a}° = ${180 - a}°.`); },
      () => { const a = 2 * ri(20, 70); return Q(`Oz là tia phân giác của ∠xOy = ${a}°. Tính ∠xOz (độ).`, a / 2, `${a}° : 2 = ${a / 2}°.`); },
    ],
  },
  '7-9': {
    th: [
      'Đường thẳng c cắt hai đường thẳng a, b tạo ra các cặp góc: <b>so le trong</b>, <b>đồng vị</b>, <b>trong cùng phía</b>.',
      '<b>Dấu hiệu nhận biết a // b:</b> Có một cặp góc <b>so le trong bằng nhau</b>, hoặc một cặp góc <b>đồng vị bằng nhau</b> (hoặc cặp trong cùng phía bù nhau).',
    ],
    ex: ['Đường thẳng c cắt a, b tạo một cặp góc đồng vị đều bằng 70°. Kết luận gì về a và b?', '<b>a // b</b> (theo dấu hiệu nhận biết hai đường thẳng song song).'],
    err: '❌ <b>Sai:</b> Nhầm vị trí góc so le trong với góc đồng vị; thấy hai góc trong cùng phía bằng 70° lại kết luận song song.<br>✅ <b>Đúng:</b> Trong cùng phía phải có <b>tổng bằng 180°</b> thì hai đường mới song song.',
    mini: [
      () => MC('Nếu đường thẳng c cắt a, b tạo cặp góc trong cùng phía có tổng 180° thì:', ['a // b', 'a ⊥ b', 'a trùng b', 'Không kết luận được'], 'Hai góc trong cùng phía bù nhau ⇒ a // b.'),
      () => MC('Cặp góc ở vị trí so le trong bằng nhau là dấu hiệu của:', ['Hai đường thẳng song song', 'Hai đường thẳng vuông góc', 'Hai góc đối đỉnh', 'Tia phân giác'], 'Dấu hiệu nhận biết hai đường thẳng song song.'),
    ],
  },
  '7-10': {
    th: [
      '<b>Tiên đề Euclid:</b> Qua một điểm ngoài một đường thẳng chỉ có <b>một</b> đường thẳng song song với đường thẳng đó.',
      'Nếu <code>a // b</code> thì mọi cặp góc so le trong bằng nhau, đồng vị bằng nhau, trong cùng phía bù nhau.',
      'Hai đường thẳng phân biệt cùng vuông góc (hoặc cùng song song) với đường thẳng thứ ba thì song song với nhau.',
    ],
    ex: ['Cho a // b, góc đồng vị thứ nhất bằng 110°. Tính góc đồng vị thứ hai.', 'Vì a // b nên hai góc đồng vị bằng nhau: <b>110°</b>.'],
    err: '❌ <b>Sai:</b> Áp dụng tính chất góc so le trong bằng nhau khi đề bài chưa cho hai đường thẳng song song.<br>✅ <b>Đúng:</b> Phải chứng minh hoặc có giả thiết a // b mới được suy ra các góc bằng nhau.',
    mini: [
      () => { const a = ri(40, 140); return Q(`Cho a // b, cát tuyến c tạo một góc ${a}°. Góc trong cùng phía với nó bằng bao nhiêu độ?`, 180 - a, `Hai góc trong cùng phía bù nhau: 180° − ${a}° = ${180 - a}°.`); },
      () => MC('Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì:', ['Song song với nhau', 'Vuông góc với nhau', 'Trùng nhau', 'Cắt nhau'], 'Quan hệ từ vuông góc đến song song.'),
    ],
  },
  '7-11': {
    th: [
      '<b>Định lí</b> thường viết dưới dạng "Nếu … thì …": phần sau "Nếu" là <b>giả thiết (GT)</b>, phần sau "thì" là <b>kết luận (KL)</b>.',
      '<b>Chứng minh định lí</b> là dùng lập luận logic từ GT và các kiến thức đã biết để suy ra KL.',
    ],
    ex: ['Xác định GT, KL của: "Nếu hai góc đối đỉnh thì chúng bằng nhau".', 'GT: Hai góc đối đỉnh. KL: Chúng bằng nhau.'],
    err: '❌ <b>Sai:</b> Dùng ví dụ đo một vài hình vẽ cụ thể để thay cho bước chứng minh định lí.<br>✅ <b>Đúng:</b> Đo đạc chỉ giúp dự đoán, chứng minh định lí phải lập luận tổng quát.',
    mini: [
      () => MC('Trong định lí "Nếu a ⊥ c và b ⊥ c thì a // b", phần giả thiết là:', ['a ⊥ c và b ⊥ c', 'a // b', 'a cắt b', 'a ⊥ b'], 'Phần đứng sau chữ "Nếu" là giả thiết.'),
      () => MC('Phần sau chữ "thì" của định lí gọi là:', ['Kết luận (KL)', 'Giả thiết (GT)', 'Tiên đề', 'Ví dụ'], 'Phần sau chữ "thì" là kết luận.'),
    ],
  },
  '7-12': {
    th: [
      '<b>Tổng ba góc của một tam giác bằng 180°.</b>',
      'Trong tam giác vuông, hai góc nhọn phụ nhau (tổng bằng <b>90°</b>).',
      'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó.',
    ],
    ex: ['ΔABC có ∠A = 80°, ∠B = 45°. Tính ∠C.', '∠C = 180° − 80° − 45° = <b>55°</b>.'],
    err: '❌ <b>Sai:</b> Cộng ba góc bằng 360° (nhầm với tứ giác) hoặc quên tam giác vuông đã có sẵn một góc 90°.<br>✅ <b>Đúng:</b> Tổng 3 góc tam giác luôn là 180°.',
    mini: [
      () => { const a = ri(30, 80), b = ri(30, 140 - a); return Q(`ΔABC có ∠A = ${a}°, ∠B = ${b}°. Tính ∠C (độ).`, 180 - a - b, `180° − ${a}° − ${b}° = ${180 - a - b}°.`); },
      () => { const b = ri(15, 75); return Q(`ΔABC vuông tại A có ∠B = ${b}°. Tính ∠C (độ).`, 90 - b, `90° − ${b}° = ${90 - b}°.`); },
    ],
  },
  '7-13': {
    th: [
      'Hai tam giác bằng nhau: các cạnh tương ứng bằng nhau, các góc tương ứng bằng nhau.',
      'Phải viết đúng thứ tự đỉnh tương ứng: <code>ΔABC = ΔMNP ⇒ AB = MN, ∠A = ∠M</code>…',
      '<b>Trường hợp 1 (c.c.c):</b> Nếu 3 cạnh của tam giác này bằng 3 cạnh của tam giác kia thì hai tam giác bằng nhau.',
    ],
    ex: ['Cho ΔABC = ΔDEF, biết AB = 5 cm, ∠C = 40°. Tìm DE và ∠F.', '<b>DE = AB = 5 cm</b>, <b>∠F = ∠C = 40°</b>.'],
    err: '❌ <b>Sai:</b> Viết sai thứ tự đỉnh tương ứng khi kết luận hai tam giác bằng nhau.<br>✅ <b>Đúng:</b> Kiểm tra kỹ từng cặp đỉnh tương ứng trước khi viết kí hiệu "=".',
    mini: [
      () => { const x = ri(4, 15); return Q(`Cho ΔABC = ΔHIK có BC = ${x} cm. Tính IK (cm).`, x, `B ứng với H, C ứng với K ⇒ IK = BC = ${x} cm.`); },
      () => MC('Nếu AB = DE, BC = EF, AC = DF thì ΔABC = ΔDEF theo trường hợp:', ['c.c.c', 'c.g.c', 'g.c.g', 'g.g.g'], 'Ba cặp cạnh tương ứng bằng nhau → c.c.c.'),
    ],
  },
  '7-14': {
    th: [
      '<b>Trường hợp 2 (c.g.c):</b> Hai cạnh và <b>góc xen giữa</b> của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia.',
      '<b>Trường hợp 3 (g.c.g):</b> Một cạnh và <b>hai góc kề</b> cạnh ấy bằng nhau.',
    ],
    ex: ['ΔABC và ΔDEF có AB = DE, ∠A = ∠D, AC = DF. Bằng nhau theo trường hợp nào?', 'Góc A xen giữa AB, AC; góc D xen giữa DE, DF ⇒ <b>c.g.c</b>.'],
    err: '❌ <b>Sai:</b> Dùng trường hợp <b>c.c.g</b> (góc không xen giữa hai cạnh) để kết luận bằng nhau.<br>✅ <b>Đúng:</b> Góc bắt buộc phải <b>xen giữa</b> hai cạnh đang xét.',
    mini: [
      () => MC('ΔABC và ΔMNP có ∠B = ∠N, BC = NP, ∠C = ∠P. Trường hợp bằng nhau nào?', ['g.c.g', 'c.g.c', 'c.c.c', 'Không bằng nhau'], 'Hai góc kề cạnh BC và NP bằng nhau → g.c.g.'),
      () => MC('Để ΔABC = ΔDEF theo c.g.c khi đã có AB = DE và BC = EF, cần thêm điều kiện:', ['∠B = ∠E', '∠A = ∠D', '∠C = ∠F', 'AC = DF'], 'Góc xen giữa hai cạnh AB, BC là ∠B.'),
    ],
  },
  '7-15': {
    th: [
      'Hai tam giác vuông bằng nhau theo 4 trường hợp: (1) 2 cạnh góc vuông; (2) cạnh góc vuông – góc nhọn kề; (3) <b>cạnh huyền – góc nhọn</b>; (4) <b>cạnh huyền – cạnh góc vuông</b>.',
    ],
    ex: ['Hai tam giác vuông có cạnh huyền bằng 10 cm và một cạnh góc vuông bằng 6 cm. Có bằng nhau không?', '<b>Có</b>, theo trường hợp cạnh huyền – cạnh góc vuông.'],
    err: '❌ <b>Sai:</b> Quên ghi "vuông tại ..." trước khi áp dụng trường hợp cạnh huyền – cạnh góc vuông.<br>✅ <b>Đúng:</b> Phải xét trong hai tam giác vuông mới dùng được cạnh huyền.',
    mini: [
      () => MC('Hai tam giác vuông có cạnh huyền bằng nhau và một góc nhọn bằng nhau thì bằng nhau theo:', ['Cạnh huyền – góc nhọn', 'c.c.c', 'Cạnh huyền – cạnh góc vuông', 'Hai cạnh góc vuông'], 'Trường hợp cạnh huyền – góc nhọn.'),
      () => MC('Hai tam giác vuông có hai cạnh góc vuông bằng nhau thì bằng nhau theo (trường hợp tổng quát):', ['c.g.c', 'g.c.g', 'c.c.c', 'Cạnh huyền – góc nhọn'], 'Hai cạnh góc vuông và góc 90° xen giữa (c.g.c).'),
    ],
  },
  '7-16': {
    th: [
      '<b>Tam giác cân</b> tại A: AB = AC, hai góc ở đáy bằng nhau (<code>∠B = ∠C</code>). Tam giác đều: 3 cạnh bằng nhau, 3 góc = 60°.',
      '<b>Đường trung trực</b> của đoạn AB vuông góc với AB tại trung điểm của nó. Mọi điểm trên đường trung trực đều cách đều A và B.',
    ],
    ex: ['ΔABC cân tại A có ∠A = 40°. Tính ∠B.', '∠B = ∠C = (180° − 40°) : 2 = <b>70°</b>.'],
    err: '❌ <b>Sai:</b> Nhầm góc ở đỉnh với góc ở đáy của tam giác cân.<br>✅ <b>Đúng:</b> Góc đối diện với hai cạnh bên bằng nhau mới là hai góc ở đáy bằng nhau.',
    mini: [
      () => { const b = ri(35, 80); return Q(`ΔABC cân tại A có ∠B = ${b}°. Tính ∠A (độ).`, 180 - 2 * b, `∠C = ∠B = ${b}° ⇒ ∠A = 180° − 2·${b}° = ${180 - 2 * b}°.`); },
      () => { const d = ri(4, 15); return Q(`M thuộc đường trung trực của AB, MA = ${d} cm. Tính MB (cm).`, d, `M cách đều hai đầu mút A, B ⇒ MB = ${d} cm.`); },
    ],
  },
  '7-17': {
    th: [
      '<b>Dữ liệu định lượng</b> là số; <b>dữ liệu định tính</b> không phải số (tên, loại, xếp loại…).',
      'Khi thu thập dữ liệu (khảo sát, phỏng vấn) cần đảm bảo tính <b>đại diện</b>.',
    ],
    ex: ['Xếp loại học lực "Tốt, Khá, Đạt" là loại dữ liệu gì?', 'Là <b>dữ liệu định tính</b> (có thể sắp thứ tự).'],
    err: '❌ <b>Sai:</b> Chỉ khảo sát 5 bạn giỏi toán để kết luận cả trường thích học toán (mất tính đại diện).<br>✅ <b>Đúng:</b> Mẫu khảo sát phải chọn ngẫu nhiên, đủ rộng trên toàn đối tượng.',
    mini: [
      () => MC('"Chiều cao (cm) của học sinh" là dữ liệu:', ['Định lượng', 'Định tính', 'Không hợp lí', 'Phi số'], 'Chiều cao biểu diễn bằng số nên là dữ liệu định lượng.'),
      () => MC('"Màu sắc yêu thích" là dữ liệu:', ['Định tính', 'Định lượng', 'Số liệu liên tục', 'Tần số'], 'Màu sắc không phải là số → định tính.'),
    ],
  },
  '7-18': {
    th: [
      '<b>Biểu đồ hình quạt tròn:</b> Cả hình tròn tương ứng 100%; tổng tỉ lệ các hình quạt luôn bằng <b>100%</b>.',
      'Số lượng của mỗi thành phần = Tổng số × Tỉ lệ phần trăm của thành phần đó.',
    ],
    ex: ['Khảo sát 200 bạn, 35% thích bơi. Có bao nhiêu bạn thích bơi?', '200·35% = <b>70 bạn</b>.'],
    err: '❌ <b>Sai:</b> Quên chia 100 khi nhân với tỉ lệ phần trăm (200·35 = 7000!).<br>✅ <b>Đúng:</b> 35% = 35/100 = 0,35.',
    mini: [
      () => { const a = ri(20, 40), b = ri(15, 35); return Q(`Biểu đồ quạt tròn gồm 3 phần: ${a}%, ${b}% và phần còn lại. Phần còn lại là bao nhiêu %?`, 100 - a - b, `100% − ${a}% − ${b}% = ${100 - a - b}%.`); },
      () => { const n = pick([40, 80, 120, 200]), p1 = pick([10, 25, 50]); return Q(`Trong ${n} học sinh, ${p1}% đi xe đạp. Có bao nhiêu bạn đi xe đạp?`, (n * p1) / 100, `${n}·${p1}% = ${(n * p1) / 100}.`); },
    ],
  },
  '7-19': {
    th: [
      '<b>Biểu đồ đoạn thẳng</b> biểu diễn sự thay đổi của đại lượng theo thời gian (trục ngang là mốc thời gian, trục đứng là giá trị).',
      'Đoạn đi lên → tăng; đi xuống → giảm; nằm ngang → không đổi.',
    ],
    ex: ['Doanh thu tháng 1 là 50 triệu, tháng 2 là 65 triệu. Tháng 2 tăng bao nhiêu triệu?', '65 − 50 = <b>15 triệu</b>.'],
    err: '❌ <b>Sai:</b> Dùng biểu đồ đoạn thẳng để so sánh các đối tượng rời rạc không theo thứ tự thời gian.<br>✅ <b>Đúng:</b> Biểu đồ đoạn thẳng dùng cho chuỗi dữ liệu thay đổi theo thời gian.',
    mini: [
      () => { const a = ri(20, 28), b = ri(29, 36); return Q(`Nhiệt độ lúc 8h là ${a}°C, lúc 12h là ${b}°C. Nhiệt độ tăng thêm bao nhiêu độ?`, b - a, `${b} − ${a} = ${b - a}°C.`); },
      () => MC('Biểu đồ nào thích hợp nhất để theo dõi lượng mưa qua 12 tháng trong năm?', ['Biểu đồ đoạn thẳng', 'Biểu đồ quạt tròn', 'Biểu đồ tranh', 'Cột ghép'], 'Theo dõi sự thay đổi theo thời gian dùng biểu đồ đoạn thẳng.'),
    ],
  },
  '7-20': {
    th: [
      `<b>Tỉ lệ thức</b> là đẳng thức hai tỉ số: ${frac('a', 'b')} = ${frac('c', 'd')}.`,
      'Tính chất cơ bản: Nếu <code>a/b = c/d</code> thì <code>a·d = b·c</code> (nhân chéo bằng nhau).',
    ],
    ex: [`Tìm x biết ${frac('x', 6)} = ${frac(5, 3)}.`, 'x·3 = 6·5 = 30 ⇒ <b>x = 10</b>.'],
    err: '❌ <b>Sai:</b> Nhân ngang tử với tử thay vì nhân chéo.<br>✅ <b>Đúng:</b> Tích ngoại tỉ bằng tích trung tỉ: <code>a·d = b·c</code>.',
    mini: [
      () => { const a = ri(2, 7), k = ri(2, 6); return Q(`Tìm x trong tỉ lệ thức ${frac('x', a)} = ${frac(k * 3, 3)}.`, a * k, `x = ${a}·${k * 3} : 3 = ${a * k}.`); },
      () => MC(`Từ đẳng thức 2·9 = 3·6, tỉ lệ thức nào ĐÚNG?`, ['2/3 = 6/9', '2/9 = 3/6', '2/6 = 9/3', '3/9 = 6/2'], 'Kiểm tra nhân chéo: 2·9 = 3·6 = 18.'),
    ],
  },
};