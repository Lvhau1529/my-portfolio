# Portfolio — Lê Văn Hậu

Astro 7 (SSG, HTML render sẵn cho SEO) + GSAP (ScrollTrigger, SplitText) + Lenis. Song ngữ `/` (en, mặc định) và `/vi/`, dark / light. Có Vercel Web Analytics (`@vercel/analytics`, bật trong Vercel dashboard → Analytics).

## Chạy

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # → dist/
pnpm cv:pdf       # biên dịch CV LaTeX trong cv/ (XeLaTeX, MiKTeX) → public/files/*.pdf
pnpm og           # sau khi build: xuất lại ảnh chia sẻ public/og-*.png bằng Chrome/Edge headless
```

Deploy Vercel / Netlify / GitHub Pages: thư mục `dist/`. Đặt biến môi trường `SITE_URL` (vd. `https://hau-le.vercel.app` hoặc tên miền riêng)
để canonical, hreflang, sitemap, robots.txt và ảnh OG trỏ đúng domain (mặc định: `https://hau-le.vercel.app`).

## Sửa nội dung

Mọi nội dung (CV + portfolio) nằm ở **`src/data/profile.ts`**; chữ giao diện ở `src/data/ui.ts`.
CV PDF viết bằng LaTeX riêng: sửa `cv/cv-vi.tex`, `cv/cv-en.tex` (kiểu dáng ở `cv/harvardcv.cls`), rồi `pnpm cv:pdf && pnpm build`.
Có thể tải cả thư mục `cv/` lên Overleaf (chọn compiler XeLaTeX).

| Trang              | Nội dung                                    |
| ------------------ | ------------------------------------------- |
| `/`, `/vi/`        | Portfolio                                   |
| `/cv/`, `/vi/cv/`  | CV một cột chuẩn ATS, in / lưu PDF được     |
| `/files/*.pdf`     | CV PDF từ LaTeX, kiểu Harvard có ảnh         |

Ảnh đại diện: `src/assets/hau.jpg` (thay bằng ảnh ≥ 800×800 cho nét hơn) và `public/hau.jpg` (cho JSON-LD).
