import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ProjectCard } from '@/components/project-card';
import { projectGroups, projects } from '@/lib/projects';
import { cn } from '@/lib/utils';

/* Ảnh nền cho thanh tiêu đề trang Dự án — đặt trong thư mục public/ */
const PROJECTS_BANNER_IMAGE = '/NgocTuandz1.jpg';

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
  const hasSpotlight = !activeGroup && shown.length === 5;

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
        <nav aria-label="Lọc dự án theo nhóm" className="flex flex-wrap gap-2">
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

        <p className="mt-6 text-[13px] font-semibold text-muted-foreground" role="status">
          {activeGroup ? `${activeGroup} · ${shown.length} dự án` : `Tất cả · ${shown.length} dự án`}
        </p>

        {shown.length === 0 ? (
          <p className="mt-6 text-[15px]">Chưa có dự án nào trong nhóm này.</p>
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