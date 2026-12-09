import type { Metadata } from 'next';
import { LabChart } from '@/components/lab-chart';

export const metadata: Metadata = {
  title: 'Thí nghiệm',
  description:
    'Biểu đồ tương tác dữ liệu đo cảm biến nhiệt độ LM35 và cường độ sáng LDR từ trạm quan trắc Arduino.',
};

export default function LabPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <p className="ed-eyebrow text-muted-foreground">Dữ liệu thực nghiệm</p>
      <h1 className="mt-2 text-[32px] font-normal tracking-[0.01em] uppercase text-[var(--primary-display)]">
        Thí nghiệm
        <span className="ml-2 font-serif text-[38px] italic normal-case">cảm biến</span>
      </h1>
      <p className="mt-3 max-w-2xl text-[17px] leading-[1.68] text-muted-foreground">
        Chuỗi dữ liệu đo mẫu từ trạm quan trắc Arduino trong khoảng 08:00 – 20:00. Chọn kênh cảm
        biến hoặc kéo thanh trượt để đối chiếu từng điểm đo.
      </p>
      <div className="mt-8">
        <LabChart />
      </div>
    </main>
  );
}