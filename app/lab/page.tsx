import type { Metadata } from 'next';
import { LabChart } from '@/components/lab-chart';

export const metadata: Metadata = {
  title: 'Phòng thí nghiệm',
  description:
    'Biểu đồ tương tác dữ liệu đo cảm biến nhiệt độ LM35 và cường độ sáng LDR từ trạm quan trắc Arduino.',
};

export default function LabPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Phòng thí nghiệm</h1>
      <p className="mt-2 text-muted-foreground">
        Dữ liệu đo mẫu từ trạm quan trắc Arduino. Chọn cảm biến, kéo thanh trượt hoặc bấm/Tab vào
        từng điểm để xem giá trị.
      </p>
      <div className="mt-8">
        <LabChart />
      </div>
    </main>
  );
}