## Luật dự án

- **Stack chuẩn:** Next.js 16 App Router (`app/`), TypeScript (`strict: true`, không dùng `any`), Tailwind CSS v4 (CSS-first, không tạo `tailwind.config.js`), `shadcn/ui` (Radix Nova), `next-themes`, `next/image`.
- **Ranh giới Server / Client:** Server Component là mặc định. Tuyệt đối **không** đặt `'use client'` trong `app/layout.tsx` hay các file `page.tsx`; chỉ tách Client Component khi thật sự cần state, sự kiện hoặc hook trình duyệt, và giải thích rõ lý do trong `README.md`.
- **Route động & `searchParams` (Next.js 16):** `params` và `searchParams` là `Promise` — luôn dùng `await params` / `await searchParams`. Khi không tìm thấy slug, gọi `notFound()` để trả đúng mã HTTP `404`.
- **Không dùng cú pháp lỗi thời:** không tạo thư mục `pages/`, không dùng `getServerSideProps`, `next/router`, `middleware.ts`, `next lint` hay gói `shadcn-ui` cũ.
- **Kiểm chứng bắt buộc:** trước mỗi lần commit, chạy sạch `npx tsc --noEmit`, `npm run lint` và `npm run build`.