# Kiểm thử giao diện tự động (Playwright, chromium headless + WebGL phần mềm)
import sys, json, os
from playwright.sync_api import sync_playwright
html = os.path.abspath(sys.argv[1]); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1366, 'height': 860})
    pg.on('console', lambda m: errs.append(('console', m.text)) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append(('pageerror', str(e))))
    url = 'file://' + html
    pg.goto(url); pg.wait_for_timeout(1500)
    # thử nút xoá tiến độ 2 bước (không dùng hộp thoại)
    pg.goto(url + '#tien-do'); pg.wait_for_timeout(200); pg.locator('#rs').click(); pg.locator('#rs').click(); pg.wait_for_timeout(200); pg.goto(url + '#home'); pg.wait_for_timeout(800); pg.screenshot(path=f'{out}/01-trang-chu.png')
    ids = pg.evaluate("""() => [...Array(4)].flatMap((_, i) => { const g = i + 6; return [...Array(g === 6 ? 9 : 10).keys()].map(n => g + '-' + (n + 1)); })""")
    nviz = 0
    for cid in ids:
        for tab in ['kt', 'mh', 'lt']:
            pg.goto(f'{url}#cd-{cid}-{tab}'); pg.wait_for_timeout(250)
            if tab == 'mh':
                chips = pg.locator('.vsel .chip').count() or 1
                for j in range(chips):
                    if j: pg.locator('.vsel .chip').nth(j).click(); pg.wait_for_timeout(250)
                    nviz += 1
                    # bấm lần lượt các chế độ của mô hình 2D, kéo thử thanh trượt
                    for k in range(pg.locator('.w2-modes .chip').count()):
                        pg.locator('.w2-modes .chip').nth(k).click(); pg.wait_for_timeout(120)
                        for s in pg.locator('.w2-ctrl input[type=range]').all()[:3]:
                            s.evaluate("e => { e.value = e.max; e.dispatchEvent(new Event('input')); e.value = e.min; e.dispatchEvent(new Event('input')); }")
                    for s in pg.locator('.v3-ctrl input[type=range]').all():
                        s.evaluate("e => { e.value = e.max; e.dispatchEvent(new Event('input')); }"); pg.wait_for_timeout(60)
                        s.evaluate("e => { e.value = (+e.min + +e.max) / 2; e.dispatchEvent(new Event('input')); }")
                    info = pg.locator('.w2-info, .v3-info').first.inner_text() if pg.locator('.w2-info, .v3-info').count() else ''
                    if not info.strip(): errs.append(('trống thông tin', cid, j))
            if tab == 'lt':
                # trả lời 10 câu (cố tình sai) để đi hết vòng
                for _ in range(10):
                    if pg.locator('.opt').count(): pg.locator('.opt').first.click()
                    else:
                        pg.locator('#a1').fill('123456')
                        if pg.locator('#a2').count(): pg.locator('#a2').fill('1')
                        pg.locator('#chk').click()
                    pg.locator('#nx').click()
                if not pg.locator('.result').count(): errs.append(('không ra kết quả luyện tập', cid))
    print('Đã mở', len(ids), 'chuyên đề,', nviz, 'mô hình')
    # ảnh chụp các trang tiêu biểu + 4 mục tiêu & Desmos mini
    shots = [('#lop-8', '02-lop-8'), ('#cd-7-10-kt', '03-kien-thuc-7-10'), ('#cd-9-6-mh', '05-do-thi-9-6'), ('#cd-7-9-mh', '06-tam-giac-7-9'), ('#goc-8', '13-lay-lai-goc'), ('#kiem-tra', '14-de-kiem-tra'), ('#thi-10', '15-thi-vao-10'), ('#hsg', '16-thi-hsg'), ('#do-thi', '17-desmos-mini'), ('#tien-do', '09-tien-do')]
    for h, n in shots: pg.goto(url + h); pg.wait_for_timeout(700); pg.screenshot(path=f'{out}/{n}.png')
    # 3D: hộp chữ nhật trải hình 60% + hình nón trải hết + hình trụ tạo lập dở
    for mid, key, val, n in [('hop-cn', 1, 0.6, '04-3d-hop-trai-hinh'), ('hop-cn', 2, 0.55, '04b-3d-hop-xep-khoi'), ('non', 1, 1, '07-3d-non-trai'), ('tru', 2, 0.62, '08-3d-tru-tao-lap'), ('chop-tugiac', 0, 0.7, '08b-3d-chop-trai'), ('cau', 0, 0.8, '08c-3d-cau-cat')]:
        pg.goto(f'{url}#3d-{mid}'); pg.wait_for_timeout(600)
        anims = pg.locator('.v3-ctrl .sl.anim input')
        k = min(key - 1, anims.count() - 1) if key else 0
        anims.nth(max(0, k)).evaluate(f"e => {{ e.value = {val}; e.dispatchEvent(new Event('input')); }}"); pg.wait_for_timeout(700)
        pg.screenshot(path=f'{out}/{n}.png')
    # Luyện tập: trả lời đúng bằng đáp án trong bộ nhớ không truy cập được -> kiểm tra chấm đúng/sai qua một câu số
    pg.goto(url + '#cd-6-1-lt'); pg.wait_for_timeout(300); pg.screenshot(path=f'{out}/10-luyen-tap.png')
    # điện thoại
    m = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    m.on('pageerror', lambda e: errs.append(('pageerror-mobile', str(e))))
    m.goto(url + '#cd-9-10-mh'); m.wait_for_timeout(1200); m.screenshot(path=f'{out}/11-dien-thoai-3d.png', full_page=True)
    m.goto(url + '#home'); m.wait_for_timeout(900); m.screenshot(path=f'{out}/12-dien-thoai-trang-chu.png')
    b.close()
print('LỖI:', json.dumps(errs, ensure_ascii=False, indent=1) if errs else 'không có')