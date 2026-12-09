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
      <p className="font-serif text-7xl italic text-[var(--primary-display)]">404</p>
      <h1 className="mt-3 text-[26px] font-bold">Không tìm thấy trang</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">
        Đường dẫn này không tồn tại hoặc dự án đã bị đổi tên (HTTP 404).
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild size="lg" className="h-10 rounded-sm px-5 text-[15px] font-semibold">
          <Link href="/">Về trang chủ</Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-10 rounded-sm border-foreground/80 bg-transparent px-5 text-[15px] font-semibold hover:bg-secondary"
        >
          <Link href="/projects">Xem dự án</Link>
        </Button>
      </div>
    </main>
  );
}