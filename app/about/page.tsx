import type { Metadata } from 'next';
import Link from 'next/link';
import { CircularAvatar } from '@/components/circular-avatar';

export const metadata: Metadata = {
  title: 'Giới thiệu',
  description:
    'Nguyễn Ngọc Tuấn – sinh viên Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM. Kỹ năng mô phỏng, phần cứng nhúng và phát triển web.',
};

const skillGroups: { code: string; group: string; items: string }[] = [
  {
    code: '01',
    group: 'Mô phỏng & Dữ liệu',
    items: 'Matlab & Mô phỏng truyền nhiệt · Python & Xử lý tín hiệu (ECG, FFT)',
  },
  {
    code: '02',
    group: 'Phần cứng & Tự động hoá',
    items: 'C++ & Arduino (cảm biến LM35, LDR) · Lập trình PLC (Ladder) · PCB / CAD / SnapMagic',
  },
  {
    code: '03',
    group: 'Web & Ngoại ngữ',
    items: 'React 19 · Next.js · Tailwind CSS v4 · Tiếng Anh (VSTEP)',
  },
];

const timeline: { label: string; text: string; href?: string; linkLabel?: string }[] = [
  { label: 'BT1', text: 'Trang portfolio tĩnh bằng HTML, CSS và JavaScript thuần.' },
  {
    label: 'BT3',
    text: 'Portfolio v2 bằng React + Vite: quản lý state, lọc dự án, biểu đồ đo và GitHub API.',
    href: 'https://portfolio-react-seven-delta-25.vercel.app',
    linkLabel: 'Xem bản v2 ↗',
  },
  {
    label: 'BT4',
    text: 'Portfolio v3 bằng Next.js App Router: routing đa trang, SEO và Server Components.',
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[248px_1fr] md:items-start md:gap-12">
        <div>
          <p className="ed-eyebrow text-muted-foreground">Về tôi</p>
          <h1 className="mt-2 text-[32px] font-normal tracking-[0.01em] uppercase text-[var(--primary-display)]">
            Nguyễn
            <span className="block font-serif text-[38px] italic normal-case">Ngọc Tuấn</span>
          </h1>
          <div className="mt-7 flex justify-center md:justify-start">
            <CircularAvatar size="about" />
          </div>
        </div>

        <div>
          <div className="space-y-4 text-[17px] leading-[1.68]">
            <p>
              Mình là <strong>Nguyễn Ngọc Tuấn</strong>, sinh viên ngành Vật lý tin học, Trường Đại
              học Khoa học tự nhiên, ĐHQG-HCM.
            </p>
            <p className="text-muted-foreground">
              Công việc học tập của mình nằm ở giao điểm giữa vật lý và lập trình: mô hình hoá bài
              toán truyền nhiệt, thiết kế mạch điều khiển, thu thập tín hiệu cảm biến và xây dựng
              trang web để trình bày kết quả trực quan.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[15px] font-bold">
              <Link href="/projects" className="text-primary underline-offset-4 hover:underline">
                Xem 5 dự án →
              </Link>
              <Link href="/lab" className="text-primary underline-offset-4 hover:underline">
                Thí nghiệm cảm biến →
              </Link>
              <a
                href="https://github.com/ngoctuan-hcmus"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <section className="mt-12" aria-labelledby="skills-heading">
            <h2 id="skills-heading" className="ed-eyebrow text-primary">
              Kỹ năng
            </h2>
            <dl className="mt-3 divide-y border-y">
              {skillGroups.map((item) => (
                <div
                  key={item.group}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[225px_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="text-[14px] font-semibold text-muted-foreground">
                    <span className="mr-2 font-mono font-bold text-primary">{item.code}</span>
                    {item.group}
                  </dt>
                  <dd className="text-[15px] leading-[1.6]">{item.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12" aria-labelledby="journey-heading">
            <h2 id="journey-heading" className="ed-eyebrow text-primary">
              Hành trình học web
            </h2>
            <ol className="mt-4 ml-1.5 space-y-6 border-l">
              {timeline.map((step) => (
                <li key={step.label} className="relative pl-6">
                  <span
                    className="absolute -left-[5.5px] top-[6px] h-2.5 w-2.5 rounded-full border-2 border-primary bg-background"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[13px] font-bold text-primary">
                    {step.label}
                  </span>
                  <p className="mt-1 text-[15px] leading-[1.6]">{step.text}</p>
                  {step.href && step.linkLabel ? (
                    <a
                      href={step.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-[13px] font-bold text-primary underline-offset-4 hover:underline"
                    >
                      {step.linkLabel}
                    </a>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </main>
  );
}