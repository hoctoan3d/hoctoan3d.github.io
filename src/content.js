// Gộp nội dung 4 khối lớp
import { G6, G7 } from './content-a.js';
import { G8, G9 } from './content-b.js';
export const MACH = { so: ['Số và Đại số', '#4f8cff'], hinh: ['Hình học và Đo lường', '#ff8c42'], tk: ['Thống kê và Xác suất', '#2bb673'] };
export const GRADES = [[6, G6], [7, G7], [8, G8], [9, G9]].map(([g, list]) => ({ g, list: list.map((c) => ({ ...c, g, id: `${g}-${c.n}` })) }));
export const ALL = GRADES.flatMap((x) => x.list);
export const byId = (id) => ALL.find((c) => c.id === id);