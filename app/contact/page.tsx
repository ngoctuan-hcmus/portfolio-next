import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Liên hệ',
  description: 'Gửi tin nhắn cho Nguyễn Ngọc Tuấn – hợp tác dự án mô phỏng, phần cứng nhúng hoặc web.',
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-xl px-5 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Liên hệ</h1>
      <p className="mt-2 text-muted-foreground">
        Điền form bên dưới. Đây là bản demo nên tin nhắn chỉ được kiểm tra hợp lệ trên trình duyệt.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </main>
  );
}