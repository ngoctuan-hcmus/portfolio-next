# Portfolio v3 – Next.js

**Sinh viên:** Nguyễn Ngọc Tuấn · Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
**Môn học:** PHY10615 – Phát triển ứng dụng web · **Bài tập:** BT4 – Portfolio v3

| | |
|---|---|
| 🌐 **Link production (Vercel)** | [ĐIỀN LINK VERCEL PRODUCTION SAU KHI DEPLOY] |
| 📦 **GitHub** | https://github.com/ngoctuan-hcmus/portfolio-next |
| 🔗 Bản trước (BT3, React + Vite) | https://portfolio-react-seven-delta-25.vercel.app |

Portfolio cá nhân xây bằng **Next.js 16 (App Router) + TypeScript strict + Tailwind CSS v4 + shadcn/ui**, có dark mode (`next-themes`), render sẵn trên server để tối ưu SEO.

## Ảnh chụp màn hình

| Light | Dark |
|---|---|
| ![Trang chủ light](docs/home-light.png) | ![Trang chủ dark](docs/home-dark.png) |

![Kết quả Lighthouse](docs/lighthouse.png)

## Sơ đồ route

```mermaid
graph TD
    L["app/layout.tsx · Server<br/>Header, Footer, ThemeProvider"]
    L --> H["/ · Server<br/>Hero, dự án nổi bật, repo GitHub"]
    L --> A["/about · Server"]
    L --> P["/projects · Server<br/>lọc bằng ?group="]
    L --> LAB["/lab · Server"]
    L --> C["/contact · Server"]
    L --> NF["not-found.tsx · 404"]
    P --> D["/projects/[slug] · Server<br/>generateMetadata + notFound()"]
    LAB --> LC(["LabChart · Client"])
    C --> CF(["ContactForm · Client"])
    P --> PQ(["ProjectQuickView · Client<br/>shadcn Dialog"])
    L --> TT(["ThemeToggle · Client"])
```

| Route | Loại | Mô tả |
|---|---|---|
| `/` | Server | Giới thiệu ngắn, 3 dự án nổi bật, 6 repo GitHub mới nhất (fetch trên server, cache 10 phút) |
| `/about` | Server | Giới thiệu, kỹ năng, hành trình BT1 → BT3 → BT4 |
| `/projects` | Server | Danh sách 5 dự án, lọc theo nhóm bằng `?group=` (đọc qua `await searchParams`) |
| `/projects/[slug]` | Server (SSG) | Chi tiết dự án; `generateStaticParams`, `generateMetadata` (title + description), `await params`, `notFound()` |
| `/lab` | Server + Client | Biểu đồ tương tác LM35 / LDR |
| `/contact` | Server + Client | Form liên hệ có kiểm tra dữ liệu |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Tự sinh | SEO: `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` |

URL không tồn tại (ví dụ `/projects/khong-ton-tai`) hiển thị `app/not-found.tsx` và trả về **HTTP 404 thật** (kiểm tra ở DevTools → Network).

## Server Component và Client Component

Mặc định mọi file là **Server Component**. `layout.tsx` và các `page.tsx` **không** có `'use client'`. Chỉ 5 component nhỏ ("đảo" client) cần `'use client'`:

| Component | Vì sao phải là Client Component |
|---|---|
| `components/theme-provider.tsx` | Bọc `NextThemesProvider` (React Context) để `app/layout.tsx` vẫn giữ được là Server Component |
| `components/theme-toggle.tsx` | Dùng hook `useTheme` của `next-themes` và sự kiện `onClick` để đổi giao diện sáng/tối |
| `components/lab-chart.tsx` | Dùng `useState` (chọn cảm biến, số điểm, điểm đang chọn) và sự kiện `onClick`/`onChange`/`onFocus` |
| `components/contact-form.tsx` | Dùng `useState` cho ô nhập, `onSubmit` và hiển thị lỗi kiểm tra dữ liệu |
| `components/project-quick-view.tsx` | shadcn `Dialog` (Radix) cần state mở/đóng và xử lý bàn phím trên trình duyệt |

Các phần còn lại chạy trên server: lấy dữ liệu GitHub bằng `fetch` (`lib/github.ts`), render danh sách dự án, trang chi tiết, sitemap. Lợi ích: HTML đầy đủ nội dung ngay khi tải (xem bằng *View Source*), ít JavaScript gửi xuống trình duyệt, công cụ tìm kiếm đọc được.

> Quy tắc: đẩy `'use client'` xuống component lá nhỏ nhất có tương tác, không đặt ở `layout.tsx` hay `page.tsx`.

## Chất lượng (Lighthouse, build production)

| Trang | Accessibility | SEO | Best Practices |
|---|---|---|---|
| `/`, `/about`, `/projects`, `/projects/[slug]`, `/lab`, `/contact` | 100 | 100 | 100 |

(Đo trên bản `next build` + `next start`, cập nhật lại số liệu trên link Vercel ở phần ảnh chụp.)

## Công nghệ

- Next.js 16.4 (App Router, Turbopack), React 19, TypeScript strict (không dùng `any`)
- Tailwind CSS v4, shadcn/ui (`button`, `card`, `dialog`), Lucide icons
- `next/font` (Be Vietnam Pro, JetBrains Mono), `next/image`
- `next-themes` cho dark mode (không nhấp nháy, `suppressHydrationWarning` trên `<html>`)

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Cấu trúc thư mục

```
app/
  layout.tsx, page.tsx, not-found.tsx
  about/  projects/  projects/[slug]/  lab/  contact/
  sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
components/   theme-toggle, lab-chart, contact-form, project-card, project-quick-view, ui/
lib/          projects.ts, measurements.ts, github.ts, site.ts
AGENTS.md     luật dự án cho trợ lý AI
AI_LOG.md     nhật ký sử dụng AI (Mức 3)
```