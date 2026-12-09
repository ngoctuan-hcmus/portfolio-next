# Nhật ký sử dụng AI (AI_LOG.md)

- **Sinh viên:** Nguyễn Ngọc Tuấn
- **Môn học:** PHY10615 – Phát triển ứng dụng web
- **Bài tập:** BT4 – Portfolio v3 (`portfolio-next`)
- **Mức áp dụng theo quy định môn học:** **Mức 3 · AI cộng tác** (được dùng AI hỗ trợ tạo đoạn code nhỏ và rà lỗi, nhưng sinh viên phải đọc hiểu, tự kiểm chứng và tự chịu trách nhiệm với mọi dòng code).

---

## Bảng ghi nhận các hạng mục có hỗ trợ từ AI

| Hạng mục | Việc AI hỗ trợ | Cách sinh viên tự kiểm chứng |
|---|---|---|
| `AGENTS.md` – Luật dự án | Soạn mục "Luật dự án": dùng App Router, TypeScript strict không `any`, Tailwind v4, Server Component mặc định, `await params`/`searchParams`, không dùng Pages Router / `middleware.ts` / `next lint`. | Đọc lại từng luật và đối chiếu với tài liệu Next.js 16 trong `node_modules/next/dist/docs`. |
| Dọn dự án khởi tạo | Gợi ý xoá `prisma/`, `prisma.config.ts`, `favicon.ico`, các file SVG mẫu và `TagFilter.tsx` không còn dùng. | Chạy `npx tsc --noEmit`, `npm run lint`, `npm run build` đều không lỗi sau khi xoá. |
| Layout, theme & font tiếng Việt | Viết `layout.tsx` (Server Component, `metadata`, lưới 3 cột căn giữa thanh điều hướng), `theme-toggle.tsx` (nút Sáng khung vàng nhạt / Tối khung xám dùng `dark:` tránh lỗi hydration), tinh chỉnh `globals.css` sang bảng màu kem ấm `#FFF8ED` + xanh cobalt `#1D62E0` và chọn `Times New Roman` kết hợp `JetBrains_Mono` để khắc phục lỗi dấu tiếng Việt bị cách. | Bật/tắt Sáng/Tối nhiều lần và F5 không thấy nhấp nháy hay cảnh báo hydration trong Console; kiểm tra dấu tiếng Việt trên tiêu đề in hoa, thẻ dự án và phần mô tả đều khít nét. |
| Thành phần giao diện & ảnh `next/image` | Tạo `CircularAvatar` (khung tròn viền đôi, bỏ `dark:invert`), `OpticalMedallions` (3 huy hiệu SVG xanh cobalt), cập nhật `ProjectCard` / `ProjectQuickView` dùng ảnh kỹ thuật thực tế tại `public/images/`, gắn logo HCMUS PNG nền trong suốt ở `/contact` và thiết kế thanh tiêu đề ảnh cá nhân chìm dưới chữ ở `/projects`. | Kiểm tra hiển thị ở Desktop, Mobile 390px, chế độ Sáng/Tối; kiểm tra các cặp thẻ dự án cùng hàng thẳng chân; xác nhận phần khuôn mặt trên banner `/projects` không bị cắt và chữ dễ đọc. |
| Dữ liệu & kiểu TypeScript | Soạn `lib/projects.ts` (kèm đường dẫn `image` và `imageAlt`), `lib/measurements.ts`, `lib/github.ts` với kiểu dữ liệu rõ ràng và `try/catch` khi gọi GitHub API. | Tự đọc kiểu `Project`, `GitHubRepo`; kiểm tra trường hợp lỗi mạng vẫn hiện thông báo rõ thay vì sập trang. |
| Các trang & route động | Soạn `/`, `/about`, `/projects` (lọc `?group=` bằng `await searchParams`), `/projects/[slug]` (`generateStaticParams`, `generateMetadata`, `await params`, `notFound()`), `not-found.tsx`. | Mở `/projects/khong-ton-tai` ở DevTools → Network thấy **HTTP 404**; *View Source* trang chủ thấy HTML thật; bấm lọc `?group=` thấy danh sách đổi đúng. |
| Client Component | Viết `nav-links.tsx`, `lab-chart.tsx` (trong shadcn `Card`), `contact-form.tsx` và `project-quick-view.tsx` (shadcn `Dialog`). | Dùng bàn phím (Tab / Enter / Esc) thao tác biểu đồ, form và hộp thoại; xác nhận `layout.tsx` và toàn bộ `page.tsx` không có `'use client'`. |
| SEO & Tài liệu | Soạn `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `metadataBase`, `README.md` (sơ đồ route Mermaid, bảng Server/Client) và `AI_LOG.md`. | Mở `/sitemap.xml`, `/robots.txt`, `/opengraph-image`; chạy sạch `tsc`, `eslint`, `next build` và Lighthouse Accessibility/SEO; tự chụp ảnh thực tế gắn vào `README.md`. |

---

## Những điểm tự hiểu để trả lời vấn đáp (không dùng AI)

1. **Vì sao `layout.tsx` và các file `page.tsx` không có `'use client'`?**
   - Server Component render HTML ngay trên server nên *View Source* thấy nội dung thật, SEO tốt và gửi ít JavaScript xuống trình duyệt hơn. `'use client'` chỉ đặt ở 6 component lá có tương tác (`nav-links`, `theme-provider`, `theme-toggle`, `lab-chart`, `contact-form`, `project-quick-view`).
2. **Vì sao phải `await params` và `await searchParams` trong Next.js 16?**
   - Ở Next.js 15/16, `params` (trang `/projects/[slug]`) và `searchParams` (lọc `?group=` ở `/projects`) là `Promise`, nên component `async` phải `await` mới đọc được giá trị.
3. **Làm sao trang không tồn tại trả HTTP 404 thật?**
   - Gọi `notFound()` khi `getProject(slug)` trả `undefined`; Next.js tự hiển thị `app/not-found.tsx` và gửi đúng HTTP status `404`. Nếu chỉ trả về JSX báo lỗi bình thường thì mã HTTP vẫn là `200`.
4. **Vì sao lọc dự án bằng `?group=` thay vì `useState`?**
   - Link lọc chia sẻ hoặc đánh dấu lại được, danh sách vẫn render trên server nên công cụ tìm kiếm đọc được ngay và không tốn JavaScript phía client.
5. **Vì sao nút đổi Sáng/Tối không gây lỗi hydration?**
   - Khi render trên server chưa biết giao diện người dùng đang chọn là gì. Cả hai icon `Sun`/`Moon` và chữ `Sáng`/`Tối` luôn có sẵn trong HTML, chỉ ẩn/hiện bằng class `dark:` của Tailwind nên DOM server và client khớp nhau hoàn toàn.
6. **Làm sao tránh lỗi font/dấu tiếng Việt và giữ `next/image` tối ưu SEO?**
   - Bỏ các font thiếu bộ dấu tiếng Việt mở rộng và không bọc từ tiếng Việt vào `font-mono` hay `tracking-widest`. Toàn bộ ảnh đặt tại `public/` đều dùng `<Image>` của `next/image` kèm `alt`, `sizes` hoặc kích thước rõ ràng để tự động nén WebP/AVIF và tránh xô lệch bố cục (CLS).