# Portfolio v3 – Next.js

**Sinh viên:** Nguyễn Ngọc Tuấn · Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
**Môn học:** PHY10615 – Phát triển ứng dụng web · **Bài tập:** BT4 – Portfolio v3

| | |
|---|---|
| 🌐 **Link production (Vercel)** | https://portfolio-next-silk-alpha.vercel.app |
| 📦 **GitHub** | https://github.com/ngoctuan-hcmus/portfolio-next |
| 🔗 Bản trước (BT3, React + Vite) | https://portfolio-react-seven-delta-25.vercel.app |

Portfolio cá nhân xây bằng **Next.js 16 (App Router) + TypeScript strict + Tailwind CSS v4 + shadcn/ui**, có chế độ Sáng/Tối (`next-themes`), tối ưu `next/image` và render sẵn trên server để tối ưu SEO.

## Ảnh chụp màn hình

| Chế độ Sáng | Chế độ Tối |
|---|---|
| ![Trang chủ light](docs/home-light.png) | ![Trang chủ dark](docs/home-dark.png) |

![Kết quả Lighthouse](docs/lighthouse.png)

## Sơ đồ route

```mermaid
graph TD
    L["app/layout.tsx · Server<br/>Header, Footer, ThemeProvider"]
    L --> H["/ · Server<br/>Hero, 4 đồ án tiêu biểu, repo GitHub"]
    L --> A["/about · Server<br/>Hồ sơ, kỹ năng, hành trình"]
    L --> P["/projects · Server<br/>banner cá nhân + tìm ?q= & lọc ?group="]
    L --> LAB["/lab · Server"]
    L --> C["/contact · Server<br/>logo HCMUS + thông tin"]
    L --> NF["not-found.tsx · 404"]
    P --> D["/projects/[slug] · Server<br/>generateMetadata + notFound()"]
    P --> PS(["ProjectSearch · Client<br/>tìm từ khoá ?q="])
    LAB --> LC(["LabChart · Client"])
    C --> CF(["ContactForm · Client"])
    P --> PQ(["ProjectQuickView · Client<br/>shadcn Dialog"])
    L --> TT(["ThemeToggle · Client"])
    L --> NL(["NavLinks · Client"])
```

| Route | Loại | Mô tả |
|---|---|---|
| `/` | Server | Hero chân dung tròn + tên xanh cobalt, trích dẫn + 3 huy hiệu SVG, 4 dự án tiêu biểu với ảnh thực tế, 6 repo GitHub mới nhất (fetch trên server, cache 10 phút) |
| `/about` | Server | Hồ sơ cá nhân, ảnh chân dung tròn (`CircularAvatar`), bảng kỹ năng, hành trình BT1 → BT3 → BT4 |
| `/projects` | Server | Thanh tiêu đề nền ảnh cá nhân chìm dưới lớp chữ + danh sách 5 dự án, tìm kiếm từ khoá (`?q=`) kết hợp lọc theo nhóm (`?group=`) đọc qua `await searchParams` |
| `/projects/[slug]` | Server (SSG) | Chi tiết từng dự án kèm ảnh thực tế; `generateStaticParams`, `generateMetadata` (`title` + `description`), `await params`, `notFound()` |
| `/lab` | Server + Client | Biểu đồ tương tác LM35 / LDR trong khung shadcn `Card` |
| `/contact` | Server + Client | Logo ĐH KHTN ĐHQG-HCM PNG nền trong suốt, thông tin liên hệ và form kiểm tra hợp lệ phía trình duyệt |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Tự sinh | SEO: `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` |

URL không tồn tại (ví dụ `/projects/khong-ton-tai`) hiển thị `app/not-found.tsx` và trả về **HTTP 404 thật** (kiểm tra ở DevTools → Network).

## Server Component và Client Component

Mặc định mọi file là **Server Component**. `layout.tsx` và tất cả các `page.tsx` đều **không** có `'use client'`. Chỉ 7 component nhỏ ("đảo" client) cần `'use client'`:

| Component | Vì sao phải là Client Component |
|---|---|
| `components/nav-links.tsx` | Dùng hook `usePathname` để đánh dấu mục menu đang mở mà vẫn giữ `app/layout.tsx` là Server Component |
| `components/theme-provider.tsx` | Bọc `NextThemesProvider` (React Context) để `app/layout.tsx` vẫn giữ được là Server Component |
| `components/theme-toggle.tsx` | Dùng hook `useTheme` của `next-themes` và sự kiện `onClick` để chuyển giao diện Sáng (khung vàng nhạt) / Tối (khung xám) |
| `components/project-search.tsx` | Dùng `useState` cho ô nhập từ khoá, debounce `onChange` và `useRouter` đồng bộ tham số `?q=` trên URL |
| `components/lab-chart.tsx` | Dùng `useState` (chọn cảm biến, số điểm, điểm đang chọn) và sự kiện `onClick`/`onChange`/`onFocus` |
| `components/contact-form.tsx` | Dùng `useState` cho ô nhập, `onSubmit` và hiển thị lỗi kiểm tra dữ liệu |
| `components/project-quick-view.tsx` | shadcn `Dialog` (Radix) cần state mở/đóng và xử lý bàn phím trên trình duyệt |

Các phần còn lại (kể cả `CircularAvatar`, `OpticalMedallions`, `ProjectCard`, lấy dữ liệu GitHub bằng `fetch` trong `lib/github.ts`, render trang chi tiết, sitemap) đều chạy trên server. Lợi ích: HTML có sẵn nội dung ngay khi tải (xem bằng *View Source*), giảm JavaScript gửi xuống trình duyệt và công cụ tìm kiếm đọc được ngay.

> Quy tắc: đẩy `'use client'` xuống component lá nhỏ nhất có tương tác, không đặt ở `layout.tsx` hay `page.tsx`.

## Chất lượng (Lighthouse, build production)

| Trang | Accessibility | SEO | Best Practices |
|---|---|---|---|
| `/`, `/about`, `/projects`, `/projects/[slug]`, `/lab`, `/contact` | 100 | 100 | 100 |

(Chụp lại ảnh thực tế trên bản Vercel production và đặt vào thư mục `docs/`.)

## Công nghệ & Nguồn tư liệu

- **Framework & UI:** Next.js 16.4 (App Router, Turbopack), React 19, TypeScript strict (không dùng `any`), Tailwind CSS v4, shadcn/ui (`button`, `card`, `dialog`), Lucide icons
- **Font & Tối ưu:** Font chính không chân `Be Vietnam Pro` (`next/font/google`) kết hợp `Times New Roman` cho tiêu đề nhấn/trích dẫn và `JetBrains Mono` cho số liệu/mã môn, tối ưu ảnh bằng `next/image`, `next-themes` cho Sáng/Tối
- **Nguồn ảnh mở (Wikimedia Commons):** 5 ảnh minh họa đồ án kỹ thuật (`project-thermal.jpg`, `project-pcb.jpg`, `project-plc.jpg`, `project-arduino.jpg`, `project-ecg.jpg`) và logo ĐH KHTN ĐHQG-HCM (`hcmus-logo.png`) lưu nội bộ tại `public/images/`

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

```text
app/
  layout.tsx, page.tsx, not-found.tsx, globals.css
  about/  projects/  projects/[slug]/  lab/  contact/
  sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
components/
  circular-avatar.tsx  optical-medallions.tsx  nav-links.tsx
  theme-provider.tsx   theme-toggle.tsx        project-search.tsx
  lab-chart.tsx        contact-form.tsx        project-card.tsx
  project-quick-view.tsx                       ui/
lib/
  projects.ts  measurements.ts  github.ts  site.ts  utils.ts
public/
  NgocTuandz.jpg  NgocTuandz1.jpg  images/
AGENTS.md     luật dự án cho trợ lý AI
AI_LOG.md     nhật ký sử dụng AI (Mức 3)
```