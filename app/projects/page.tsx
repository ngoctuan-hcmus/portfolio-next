import { TagFilter } from '@/components/TagFilter';
export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dự án</h1>
      <TagFilter tags={["web", "data"]} />
      <ul className="mt-4 list-disc pl-6 space-y-2">
        <li>Đo phổ quang học</li>
        <li>Portfolio cá nhân</li>
        <li>Dashboard nhiệt độ</li>
        <li>Mô phỏng con lắc</li>
      </ul>
    </main>
  );
}