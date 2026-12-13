# Portfolio Phuong Le

Website portfolio tĩnh, xây bằng [Astro](https://astro.build). Design tokens nằm trong `src/styles/tokens.css` (Design Foundation V0.1).

## Chạy trên máy
Yêu cầu Node.js ≥ 22.

```bash
npm install
npm run dev      # xem thử tại http://localhost:4321
npm run build    # xuất website vào thư mục dist/
```

## Cập nhật nội dung
| Muốn sửa | Sửa ở đâu |
|---|---|
| Email, link mạng xã hội, CV | `src/data/site.ts` |
| Ảnh hero | Thêm `src/assets/hero.png`, làm theo hướng dẫn trong `src/components/Hero.astro` |
| Đoạn About, Services, Tools | `src/pages/about.astro` |
| Trang Works (danh sách dự án) | `src/pages/works/index.astro` |
| Trang Contact | `src/pages/contact.astro` |
| Thêm / sửa dự án | Xem `HUONG-DAN-CAP-NHAT-DU-AN.md` |
| Màu, font, khoảng cách | `src/styles/tokens.css` |

Nội dung có chữ **PLACEHOLDER** là nội dung tạm, cần thay bằng thông tin thật. Dự án có `placeholder: true` sẽ không được công cụ tìm kiếm lập chỉ mục.

## Xuất bản

Website tự xuất bản lên **GitHub Pages** mỗi khi đẩy code lên nhánh `main` (workflow `.github/workflows/deploy.yml`).
Link nội bộ luôn viết qua `withBase('/duong-dan/')` (file `src/utils/url.ts`).
