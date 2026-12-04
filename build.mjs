// Đóng gói thành dist/app.bundle.js (nạp nhanh 1 request) và MỘT file HTML chạy offline
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
const ver = process.argv[2] || '2.3.0';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020', legalComments: 'none' });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = readFileSync('src/styles.css', 'utf8');
const icon = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 6 56 19v26L32 58 8 45V19z" fill="#4f8cff"/><path d="M32 6 56 19 32 32 8 19z" fill="#8fb6ff"/><path d="M32 32v26L8 45V19z" fill="#2f6be0"/></svg>');
const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Học Toán 3D – Toán THCS lớp 6–9</title><meta name="description" content="Học Toán lớp 6, 7, 8, 9: Lấy lại gốc, Luyện đề kiểm tra, Ôn thi vào lớp 10, Thi HSG cùng mô hình 3D và đồ thị trực quan.">
<link rel="icon" href="${icon}"><style>${css}</style></head>
<body><div id="app"></div>
<!-- Bản quyền thư viện three.js: MIT License, (c) 2010-2024 three.js authors -->
<script>${js}</script></body></html>`;
mkdirSync('dist', { recursive: true });
writeFileSync('dist/app.bundle.js', r.outputFiles[0].text);
writeFileSync(`dist/hoc-toan-3d-v${ver}.html`, html);
console.log('OK', 'dist/app.bundle.js', (r.outputFiles[0].text.length / 1024).toFixed(0) + ' KB', '|', `dist/hoc-toan-3d-v${ver}.html`, (html.length / 1024).toFixed(0) + ' KB');