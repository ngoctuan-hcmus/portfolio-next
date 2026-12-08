import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectCard } from '@/components/project-card';
import { projectGroups, projects } from '@/lib/projects';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Dự án',
  description:
    'Danh sách dự án của Nguyễn Ngọc Tuấn: mô phỏng truyền nhiệt, thiết kế PCB, PLC, trạm quan trắc Arduino và xử lý tín hiệu ECG.',
};

type Props = {
  searchParams: Promise<{ group?: string }>;
};

export default async function ProjectsPage({ searchParams }: Props) {
  const { group } = await searchParams;
  const activeGroup = projectGroups.find((g) => g === group);
  const shown = activeGroup ? projects.filter((p) => p.group === activeGroup) : projects;

  const tabClass = (active: boolean) =>
    cn(
      'rounded-md border px-3 py-1.5 text-sm transition-colors',
      active
        ? 'border-primary bg-primary text-primary-foreground'
        : 'text-muted-foreground hover:bg-muted hover:text-foreground',
    );

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Dự án</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Lọc theo nhóm bằng đường dẫn <code className="font-mono text-sm">?group=…</code> – trang vẫn
        được render sẵn trên server nên công cụ tìm kiếm đọc được.
      </p>

      <nav aria-label="Lọc dự án theo nhóm" className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/projects"
          aria-current={activeGroup ? undefined : 'page'}
          className={tabClass(!activeGroup)}
        >
          Tất cả ({projects.length})
        </Link>
        {projectGroups.map((g) => (
          <Link
            key={g}
            href={`/projects?group=${encodeURIComponent(g)}`}
            aria-current={g === activeGroup ? 'page' : undefined}
            className={tabClass(g === activeGroup)}
          >
            {g}
          </Link>
        ))}
      </nav>

      <p className="mt-6 text-sm text-muted-foreground" role="status">
        Hiển thị {shown.length} dự án
      </p>

      {shown.length === 0 ? (
        <p className="mt-6">Chưa có dự án nào trong nhóm này.</p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {shown.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}