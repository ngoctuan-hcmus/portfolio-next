<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Luật dự án

- **Stack chuẩn:** Next.js 16 App Router (`app/`), TypeScript (`strict: true`, không dùng `any`), Tailwind CSS v4 (CSS-first, không tạo `tailwind.config.js`), `shadcn/ui` (Radix Nova), `next-themes`, `next/image`.
- **Ranh giới Server / Client:** Server Component là mặc định. Tuyệt đối **không** đặt `'use client'` trong `app/layout.tsx` hay các file `page.tsx`; chỉ tách Client Component khi thật sự cần state, sự kiện hoặc hook trình duyệt, và giải thích rõ lý do trong `README.md`.
- **Route động & `searchParams` (Next.js 16):** `params` và `searchParams` là `Promise` — luôn dùng `await params` / `await searchParams`. Khi không tìm thấy slug, gọi `notFound()` để trả đúng mã HTTP `404`.
- **Không dùng cú pháp lỗi thời:** không tạo thư mục `pages/`, không dùng `getServerSideProps`, `next/router`, `middleware.ts`, `next lint` hay gói `shadcn-ui` cũ.
- **Kiểm chứng bắt buộc:** trước mỗi lần commit, chạy sạch `npx tsc --noEmit`, `npm run lint` và `npm run build`.