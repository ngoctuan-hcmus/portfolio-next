import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Không tìm thấy trang',
  description: 'Trang bạn đang tìm không tồn tại hoặc đã được di chuyển.',
};

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="font-mono text-sm text-muted-foreground">Lỗi 404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Không tìm thấy trang</h1>
      <p className="mt-3 text-muted-foreground">
        Đường dẫn này không tồn tại hoặc dự án đã bị đổi tên.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild>
          <Link href="/">Về trang chủ</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projects">Xem dự án</Link>
        </Button>
      </div>
    </main>
  );
}