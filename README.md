# Học Toán 3D – Toán THCS lớp 6–9 (`v2.2.0`)

Truy cập trực tiếp trên Internet: **https://hoctoan3d.github.io/**

Ứng dụng web học và luyện thi Toán THCS (lớp 6–9 theo bộ sách *Kết nối tri thức với cuộc sống*), hỗ trợ **4 mục tiêu**:

1. **Lấy lại gốc Toán THCS**: Kiểm tra chẩn đoán lỗ hổng, học chi tiết từng bài trong **151 bài SGK (39 chuyên đề)** kèm kiến thức cần nhớ, ví dụ từng bước, **lỗi học sinh hay mắc** và bài tập nhỏ luyện ngay.
2. **Đề kiểm tra & Kho 14 đề thi thật / thi thử / Chuyên & HSG**:
   - Đề thi chính thức vào lớp 10: **Hà Nội 2026**, **TP.HCM 2026**, **TP.HCM 2025**, **Đà Nẵng 2026**.
   - Đề tham khảo Hà Nội 2025 (Đề 1 & Đề 4) + Đề kiểm tra HK1/HK2 Toán 6, 7, 8 chuẩn KNTT.
   - Đề thi Chuyên & HSG: **Chuyên KHTN (Vòng 1) 2025 & 2026**, **Phổ thông Năng Khiếu ĐHQG TP.HCM 2025**, **HSG Toán 9 Hà Nội 2024**, **HSG Toán 8 Nghệ An 2026**.
   - Đầy đủ gợi ý từng bước, lời giải chi tiết và phần câu hỏi trắc nghiệm / điền đáp số chấm tự động.
3. **Ôn thi vào lớp 10**: 7 chuyên đề trọng tâm lớp 9, đề thi thử 90 phút và nâng dần **3 cấp độ (Dễ → Vận dụng → Nâng cao)**.
4. **Phòng 3D & Đồ thị**: Mô hình hình học 3D tương tác (xoay, khai triển, đo kích thước) và công cụ vẽ đồ thị kiểu Desmos mini.

## Mới ở v2.4.1 (04/12/2026)
- **Kho giáo án các môn:** có trọn **Unit 1 Tiếng Anh 9 – Local community (7 tiết, Global Success)** theo khung 5512; xem từng tiết hoặc tải cả unit thành một file Word, phần đầu tự điền tên trường, tổ, giáo viên.
- Công cụ `tools/md-sang-giao-an.mjs`: chuyển giáo án viết bằng Markdown (mỗi tiết bắt đầu bằng `## LESSON n` hoặc `## TIẾT n`) thành dữ liệu cho kho; file nguồn để trong `tools/nguon/`.

## Mới ở v2.4.0 (04/12/2026)
- **13 đề luyện theo cấu trúc đề thi các năm** (đội giáo viên tự soạn, có lời giải, chấm tự động; kèm link thông tin đề gốc): vào 10 Hà Nội (2), Hải Phòng (2, trắc nghiệm 12–4–6), TP.HCM (2), Nghệ An, Hà Tĩnh; cuối kì I Toán 6, 7, 8, 9 theo CV 7991; HSG Toán 9.
- **Sổ tay kiến thức** (`#so-tay-6` … `#so-tay-9`): toàn bộ kiến thức cần nhớ và lỗi hay gặp của 151 bài, in được.
- **Góc giáo viên:** tải trọn bộ giáo án Toán một chương hoặc cả năm (Word); bảng lộ trình kho giáo án các môn THCS.

## Mới ở v2.3.0 (04/12/2026)
- **Ôn tập thông minh** (`#on-tap`): câu làm sai tự vào hộp ôn, quay lại sau 1 → 3 → 7 → 14 → 30 ngày với số liệu mới; **Luyện trộn** câu của nhiều chương đã học.
- **Gợi ý 3 bậc** khi luyện tập (đề cho gì → nhắc kiến thức → gợi bước đầu), không đưa lời giải trước khi trả lời; sau khi sai học sinh tự ghi nhận "Vì sao sai?".
- **Thám tử lỗi sai** (`#tham-tu`): 28 lời giải mẫu lớp 6–9, tìm bước sai, chọn lí do, xem cách sửa.
- **Góc giáo viên** (`#giao-vien`): tạo khung kế hoạch bài dạy theo Phụ lục IV CV 5512 từ một bài, phiếu bài tập kèm đáp án; tải Word hoặc in.
- Sửa lỗi trang chuyên đề (`#cd-...`) không mở được ở v2.2.1.

## Đồng bộ Cloud Supabase & Lưu trữ Offline
- Dữ liệu hồ sơ học sinh, sao đạt được, cấp độ đã mở khóa, danh sách bài đã học và nhật ký lịch sử thi được đồng bộ **hai chiều** lên PostgreSQL (Supabase) thông qua REST API an toàn (RLS + public `anon` key).
- Chạy **offline hoàn toàn** bằng `localStorage` và kho đề đóng gói sẵn khi không có Internet.

## Phát triển cục bộ
```bash
npm run kiem-tra
npm run build
```