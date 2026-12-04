// Kho giáo án các môn THCS (theo khung Phụ lục IV CV 5512).
// Toán 6–9: tạo tự động từ nội dung 151 bài của app (Góc giáo viên).
// Các môn khác: mỗi đợt thêm một file dữ liệu vào thư mục này rồi khai báo trong GIAO_AN.
// Mỗi giáo án: { mon, lop, bai, nhom, ten, tiet, html } (html là nội dung đã soạn theo khung 5512, đã được tổ chuyên môn soát).
// File dữ liệu tạo từ Markdown bằng: node tools/md-sang-giao-an.mjs (xem đầu file công cụ).
import TA9U1 from './tieng-anh-9-unit-1.js';

export const MON_THCS = [
  { key: 'toan', ten: 'Toán', trangThai: 'san-sang', ghiChu: '151 bài lớp 6–9: tạo khung giáo án từng bài hoặc tải trọn bộ một chương ngay bên trên.' },
  { key: 'ngu-van', ten: 'Ngữ văn', trangThai: 'dot-2', ghiChu: 'Đợt 2 – ưu tiên vì là môn thi vào 10.' },
  { key: 'tieng-anh', ten: 'Tiếng Anh', trangThai: 'dot-2', ghiChu: 'Đợt 2 – môn thi vào 10. Đã có trọn Unit 1 lớp 9 (7 tiết, sách Global Success); các unit khác đang soạn.' },
  { key: 'khtn', ten: 'Khoa học tự nhiên', trangThai: 'dot-3', ghiChu: 'Đợt 3.' },
  { key: 'ls-dl', ten: 'Lịch sử và Địa lí', trangThai: 'dot-3', ghiChu: 'Đợt 3.' },
  { key: 'gdcd', ten: 'Giáo dục công dân', trangThai: 'dot-4', ghiChu: 'Đợt 4.' },
  { key: 'tin-hoc', ten: 'Tin học', trangThai: 'dot-4', ghiChu: 'Đợt 4.' },
  { key: 'cong-nghe', ten: 'Công nghệ', trangThai: 'dot-4', ghiChu: 'Đợt 4.' },
  { key: 'hdtn', ten: 'Hoạt động trải nghiệm, hướng nghiệp', trangThai: 'dot-5', ghiChu: 'Đợt 5.' },
  { key: 'nghe-thuat', ten: 'Nghệ thuật (Âm nhạc, Mĩ thuật)', trangThai: 'dot-5', ghiChu: 'Đợt 5.' },
  { key: 'gdtc', ten: 'Giáo dục thể chất', trangThai: 'dot-5', ghiChu: 'Đợt 5.' },
  { key: 'gddp', ten: 'Nội dung giáo dục địa phương', trangThai: 'dot-5', ghiChu: 'Đợt 5 – cần tài liệu của tỉnh.' },
];

export const GIAO_AN = [...TA9U1];
