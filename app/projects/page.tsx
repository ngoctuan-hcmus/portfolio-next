import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ProjectCard } from '@/components/project-card';
import { ProjectSearch } from '@/components/project-search';
import { Button } from '@/components/ui/button';
import { filterProjects, projectGroups, projects, type ProjectGroup } from '@/lib/projects';
import { cn } from '@/lib/utils';

/* Ảnh nền cho thanh tiêu đề trang Dự án — đặt trong thư mục public/ */
const PROJECTS_BANNER_IMAGE = '/NgocTuandz1.jpg';

export const metadata: Metadata = {
  title: 'Dự án',
  description:
    'Danh sách dự án của Nguyễn Ngọc Tuấn: mô phỏng truyền nhiệt, thiết kế PCB, PLC, trạm quan trắc Arduino và xử lý tín hiệu ECG.',
};

type Props = {
  searchParams: Promise<{ group?: string; q?: string }>;
};

function buildProjectsHref(nextGroup?: ProjectGroup, nextQuery?: string): string {
  const params = new URLSearchParams();
  if (nextGroup) params.set('group', nextGroup);
  if (nextQuery) params.set('q', nextQuery);
  const qs = params.toString();
  return qs ? `/projects?${qs}` : '/projects';
}

export default async function ProjectsPage({ searchParams }: Props) {
  const { group, q } = await searchParams;
  const activeGroup = projectGroups.find((g) => g === group);
  const rawQuery = typeof q === 'string' ? q.trim() : '';
  const shown = filterProjects({ group: activeGroup, query: rawQuery });
  const hasActiveFilter = Boolean(activeGroup || rawQuery);
  const hasSpotlight = !activeGroup && !rawQuery && shown.length === projects.length;

  let statusText = `Tất cả · ${shown.length} dự án`;
  if (activeGroup && rawQuery) {
    statusText = `Tìm thấy ${shown.length} / ${projects.length} dự án trong "${activeGroup}" cho "${rawQuery}"`;
  } else if (rawQuery) {
    statusText = `Tìm thấy ${shown.length} / ${projects.length} dự án cho "${rawQuery}"`;
  } else if (activeGroup) {
    statusText = `${activeGroup} · ${shown.length} dự án`;
  }

  let emptyMessage = 'Chưa có dự án nào phù hợp.';
  if (activeGroup && rawQuery) {
    emptyMessage = `Không tìm thấy dự án nào khớp với từ khoá "${rawQuery}" trong nhóm "${activeGroup}".`;
  } else if (rawQuery) {
    emptyMessage = `Không tìm thấy dự án nào khớp với từ khoá "${rawQuery}".`;
  } else if (activeGroup) {
    emptyMessage = `Chưa có dự án nào trong nhóm "${activeGroup}".`;
  }

  const tabClass = (active: boolean) =>
    cn(
      'rounded-sm border px-3.5 py-1.5 text-[14px] font-semibold transition-colors',
      active
        ? 'border-primary bg-primary text-primary-foreground'
        : 'text-muted-foreground hover:bg-muted hover:text-foreground',
    );

  return (
    <main>
      <section className="projects-banner border-b">
        <div className="projects-banner-ambient-wrap" aria-hidden="true">
          <Image
            src={PROJECTS_BANNER_IMAGE}
            alt=""
            fill
            sizes="100vw"
            className="projects-banner-ambient-img object-cover object-[50%_34%]"
          />
        </div>

        <div className="projects-banner-photo-wrap" aria-hidden="true">
          <Image
            src={PROJECTS_BANNER_IMAGE}
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 100vw, 620px"
            className="object-cover object-[50%_24%]"
          />
        </div>

        <div className="projects-banner-veil" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-wrap items-end justify-between gap-6 px-5 py-12 sm:py-16">
          <div>
            <p className="ed-eyebrow text-foreground/80">Danh mục đồ án</p>
            <h1 className="mt-2 text-[34px] font-normal tracking-[0.01em] uppercase text-[var(--primary-display)] sm:text-[40px]">
              Dự án
              <span className="ml-2 font-serif text-[40px] italic normal-case sm:text-[46px]">
                cá nhân
              </span>
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-[1.65] text-foreground/90">
            Tổng hợp các đồ án từ mô phỏng truyền nhiệt, thiết kế phần cứng PCB, tự động hoá PLC
            đến cảm biến nhúng và xử lý tín hiệu.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 pt-8 pb-12">
        <div className="space-y-3.5">
          <ProjectSearch initialQuery={rawQuery} activeGroup={activeGroup} />

          <nav aria-label="Lọc dự án theo nhóm" className="flex flex-wrap gap-2">
            <Link
              href={buildProjectsHref(undefined, rawQuery)}
              aria-current={activeGroup ? undefined : 'page'}
              className={tabClass(!activeGroup)}
            >
              Tất cả ({projects.length})
            </Link>
            {projectGroups.map((g) => (
              <Link
                key={g}
                href={buildProjectsHref(g, rawQuery)}
                aria-current={g === activeGroup ? 'page' : undefined}
                className={tabClass(g === activeGroup)}
              >
                {g}
              </Link>
            ))}
          </nav>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[13px] font-semibold text-muted-foreground"
          role="status"
        >
          <span>{statusText}</span>
          {hasActiveFilter ? (
            <Link
              href="/projects"
              className="text-primary underline underline-offset-4 hover:opacity-80"
            >
              Xoá bộ lọc
            </Link>
          ) : null}
        </div>

        {shown.length === 0 ? (
          <div className="mt-5 border bg-card p-8 text-center">
            <p className="text-[16px] font-semibold">{emptyMessage}</p>
            <p className="mt-1.5 text-[14px] text-muted-foreground">
              Thử từ khoá khác (ví dụ: Matlab, PCB, PLC, Arduino, ECG) hoặc đặt lại bộ lọc.
            </p>
            <Button asChild variant="outline" className="mt-5 rounded-sm">
              <Link href="/projects">Xoá bộ lọc</Link>
            </Button>
          </div>
        ) : (
          <ul className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            {shown.map((project, index) => {
              const isSpotlight = hasSpotlight && index === 0;
              return (
                <li
                  key={project.id}
                  className={isSpotlight ? 'border-b pb-8 sm:col-span-2' : 'h-full'}
                >
                  <ProjectCard project={project} featured={isSpotlight} />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}