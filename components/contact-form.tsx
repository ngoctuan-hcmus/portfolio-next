'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Errors = { name?: string; email?: string; message?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  'mt-1.5 w-full rounded-sm border bg-background px-3 py-2 text-[15px] outline-none placeholder:text-muted-foreground/70 focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Vui lòng nhập họ tên (ít nhất 2 ký tự).';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Email chưa đúng định dạng.';
    if (message.trim().length < 10) next.message = 'Nội dung cần ít nhất 10 ký tự.';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setSent(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="text-[15px] font-semibold">
            Họ tên
          </label>
          <input
            id="name"
            placeholder="Nguyễn Văn A"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1 text-[13px] text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-[15px] font-semibold">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="ban@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1 text-[13px] text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="text-[15px] font-semibold">
            Nội dung
          </label>
          <textarea
            id="message"
            rows={6}
            placeholder="Chia sẻ ngắn gọn về dự án hoặc câu hỏi của bạn..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={inputClass}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="mt-1 text-[13px] text-destructive">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button type="submit" size="lg" className="h-10 rounded-sm px-5 text-[15px] font-semibold">
            Gửi tin nhắn →
          </Button>
          <p className="text-[13px] text-muted-foreground">
            Kiểm tra hợp lệ trực tiếp trên trình duyệt.
          </p>
        </div>

        {sent && (
          <div
            role="status"
            className="flex items-start gap-2.5 border border-primary bg-accent px-4 py-3 text-[15px] text-accent-foreground"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>Cảm ơn bạn! Tin nhắn đã được ghi nhận thành công.</p>
          </div>
        )}
      </div>
    </form>
  );
}