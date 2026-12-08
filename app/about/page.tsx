import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Giới thiệu',
  description:
    'Nguyễn Ngọc Tuấn – sinh viên Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM. Kỹ năng mô phỏng, phần cứng nhúng và phát triển web.',
};

const skillGroups: { group: string; items: string }[] = [
  {
    group: 'Mô phỏng & Dữ liệu',
    items: 'Matlab & Mô phỏng truyền nhiệt · Python & Xử lý tín hiệu (ECG, FFT)',
  },
  {
    group: 'Phần cứng & Tự động hoá',
    items: 'C++ & Arduino (cảm biến LM35, LDR) · Lập trình PLC (Ladder) · PCB / CAD / SnapMagic',
  },
  {
    group: 'Web & Ngoại ngữ',
    items: 'React 19 · Next.js · Tailwind CSS v4 · Tiếng Anh (VSTEP)',
  },
];

const timeline: { label: string; text: string }[] = [
  { label: 'BT1', text: 'Trang portfolio tĩnh bằng HTML, CSS và JavaScript thuần.' },
  { label: 'BT3', text: 'Portfolio v2 bằng React + Vite: state, lọc dự án, biểu đồ, GitHub API.' },
  { label: 'BT4', text: 'Portfolio v3 bằng Next.js App Router: routing, SEO, Server Components.' },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Giới thiệu</h1>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <Image
          src="/NgocTuandz.jpg"
          alt="Chân dung Nguyễn Ngọc Tuấn"
          width={160}
          height={160}
          className="h-40 w-40 shrink-0 rounded-2xl object-cover ring-1 ring-foreground/10"
        />
        <div className="space-y-3 leading-relaxed">
          <p>
            Mình là <strong>Nguyễn Ngọc Tuấn</strong>, sinh viên ngành Vật lý tin học, Trường Đại
            học Khoa học tự nhiên, ĐHQG-HCM.
          </p>
          <p className="text-muted-foreground">
            Mình thích những bài toán nằm giữa vật lý và lập trình: từ mô phỏng truyền nhiệt, đo cảm
            biến bằng Arduino đến dựng giao diện web để trình bày dữ liệu.
          </p>
        </div>
      </div>

      <h2 className="mt-12 text-xl font-semibold">Kỹ năng</h2>
      <dl className="mt-3 divide-y border-y">
        {skillGroups.map((item) => (
          <div key={item.group} className="py-3.5">
            <dt className="font-mono text-xs text-muted-foreground">{item.group}</dt>
            <dd className="mt-1">{item.items}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-12 text-xl font-semibold">Hành trình học web</h2>
      <ol className="mt-3 space-y-3">
        {timeline.map((step) => (
          <li key={step.label} className="flex gap-4">
            <span className="w-10 shrink-0 font-mono text-sm text-primary">{step.label}</span>
            <span>{step.text}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}