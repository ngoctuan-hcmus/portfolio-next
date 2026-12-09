import Image from 'next/image';
import Link from 'next/link';
import { ProjectQuickView } from '@/components/project-quick-view';
import { Button } from '@/components/ui/button';
import type { Project } from '@/lib/projects';

type Props = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: Props) {
  const indexLabel = String(project.id).padStart(2, '0');
  const detailHref = `/projects/${project.slug}`;

  if (featured) {
    return (
      <article className="group grid gap-6 sm:grid-cols-[1.05fr_1fr] sm:items-center sm:gap-8">
        <Link
          href={detailHref}
          aria-label={project.title}
          className="relative block aspect-[4/3] w-full overflow-hidden border bg-card"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 480px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div>
          <p className="ed-eyebrow text-primary">
            <span className="font-mono font-semibold">{indexLabel}</span> · Tiêu điểm ·{' '}
            {project.group} · <span className="font-mono font-semibold">{project.year}</span>
          </p>
          <h2 className="mt-2 text-[25px] leading-snug font-bold">
            <Link href={detailHref} className="underline-offset-4 hover:underline">
              {project.title}
            </Link>
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-muted-foreground">
            {project.summary}
          </p>
          <ul className="mt-4 flex flex-wrap gap-3 text-[13px] font-medium text-muted-foreground">
            {project.tags.map((tag) => (
              <li key={tag}>#{tag}</li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-5 text-[15px]">
            <Button asChild className="rounded-sm px-4 py-2 text-[15px] font-semibold">
              <Link href={detailHref}>Xem chi tiết →</Link>
            </Button>
            <ProjectQuickView project={project} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={detailHref}
        aria-label={project.title}
        className="relative block aspect-[4/3] w-full overflow-hidden border bg-card"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="mt-3.5 flex items-baseline justify-between gap-3">
        <span className="ed-eyebrow text-primary">
          <span className="font-mono font-semibold">{indexLabel}</span> · {project.group}
        </span>
        <span className="font-mono text-[13px] text-muted-foreground">{project.year}</span>
      </div>

      <h3 className="mt-1.5 text-[19px] leading-snug font-bold">
        <Link href={detailHref} className="underline-offset-4 hover:underline">
          {project.title}
        </Link>
      </h3>

      <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex items-center justify-between border-t pt-3 text-[13px]">
        <ProjectQuickView project={project} />
        <Link href={detailHref} className="font-bold text-primary underline-offset-4 hover:underline">
          Chi tiết →
        </Link>
      </div>
    </article>
  );
}