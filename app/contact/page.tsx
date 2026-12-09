import type { Metadata } from 'next';
import Image from 'next/image';
import { ContactForm } from '@/components/contact-form';
import { OpticalMedallions } from '@/components/optical-medallions';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Liên hệ',
  description:
    'Liên hệ với Nguyễn Ngọc Tuấn – trao đổi về dự án mô phỏng, phần cứng nhúng hoặc lập trình web.',
};

const contactInfo: { label: string; value: string; href?: string }[] = [
  {
    label: 'Đơn vị',
    value: 'Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM',
  },
  {
    label: 'Khu vực',
    value: 'TP. Hồ Chí Minh, Việt Nam',
  },
  {
    label: 'GitHub',
    value: 'github.com/ngoctuan-hcmus',
    href: 'https://github.com/ngoctuan-hcmus',
  },
  {
    label: 'Portfolio v2',
    value: 'portfolio-react-seven-delta-25.vercel.app',
    href: 'https://portfolio-react-seven-delta-25.vercel.app',
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <div className="grid gap-6 border-b pb-8 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
        <h1 className="tracking-[0.01em] text-[var(--primary-display)]">
          <span className="block text-[36px] font-normal uppercase sm:text-[48px]">Hợp tác</span>
          <span className="block font-serif text-[40px] italic sm:text-[52px]">cùng tôi</span>
        </h1>
        <OpticalMedallions idPrefix="contact" />
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.15fr] md:items-stretch md:gap-12">
        <div>
          <div className="flex flex-col items-center justify-center border bg-[#FFF8ED] px-6 py-8 text-center">
            <Image
              src="/images/hcmus-logo.png"
              alt="Logo Trường Đại học Khoa học tự nhiên, ĐHQG-HCM"
              width={144}
              height={144}
              className="h-36 w-auto object-contain"
            />
            <p className="mt-3 text-[13px] font-semibold text-[#1B1A18]">
              Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
            </p>
          </div>

          <dl className="mt-6 divide-y border-y text-[15px]">
            {contactInfo.map((item) => (
              <div key={item.label} className="py-3.5">
                <dt className="ed-eyebrow text-muted-foreground">{item.label}</dt>
                <dd className="mt-1">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {item.value} ↗
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Card className="h-full rounded-none border bg-card p-6 shadow-none ring-0">
          <ContactForm />
        </Card>
      </div>
    </main>
  );
}