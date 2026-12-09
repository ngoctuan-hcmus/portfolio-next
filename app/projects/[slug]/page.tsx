import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/lib/projects';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: 'Không tìm thấy dự án', description: 'Dự án bạn tìm không tồn tại.' };
  }
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;
  if (!project) notFound();

  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <nav aria-label="Breadcrumb" className="flex items-center justify-between text-[15px]">
        <Link
          href="/projects"
          className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          ← Tất cả dự án
        </Link>
        <span className="font-mono text-[13px] text-muted-foreground">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </nav>

      <div className="relative mt-6 h-64 w-full overflow-hidden border bg-card sm:h-80">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 728px"
          className="object-cover"
        />
      </div>

      <p className="ed-eyebrow mt-6 text-primary">
        {project.group} · <span className="font-mono">{project.year}</span>
      </p>
      <h1 className="mt-2 text-[30px] leading-snug font-bold sm:text-[34px]">{project.title}</h1>
      <p className="mt-3 text-[17px] leading-[1.68] text-muted-foreground">
        {project.description}
      </p>

      <dl className="mt-8 grid gap-4 border-y py-5 text-[15px] sm:grid-cols-3">
        <div>
          <dt className="ed-eyebrow text-muted-foreground">Vai trò</dt>
          <dd className="mt-1 font-semibold">{project.role}</dd>
        </div>
        <div>
          <dt className="ed-eyebrow text-muted-foreground">Lĩnh vực</dt>
          <dd className="mt-1 font-semibold">{project.group}</dd>
        </div>
        <div>
          <dt className="ed-eyebrow text-muted-foreground">Công nghệ</dt>
          <dd className="mt-1 font-semibold">{project.tags.join(' · ')}</dd>
        </div>
      </dl>

      <h2 className="mt-10 text-[22px] font-bold">Tổng quan</h2>
      <p className="mt-2 text-[17px] leading-[1.68]">{project.summary}</p>

      <h2 className="mt-10 text-[22px] font-bold">Điểm nhấn kỹ thuật</h2>
      <ol className="mt-3 divide-y border-y">
        {project.highlights.map((item, idx) => (
          <li key={item} className="flex items-baseline gap-4 py-3.5 text-[15px] leading-[1.6]">
            <span className="font-mono text-[13px] font-bold text-primary">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>

      <nav
        aria-label="Chuyển dự án"
        className="mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="border bg-card p-4 transition-opacity hover:opacity-80"
          >
            <span className="text-[13px] font-semibold text-muted-foreground">
              ← Dự án trước
            </span>
            <span className="mt-1 block text-[15px] font-bold">{prev.title}</span>
          </Link>
        ) : null}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className={
              prev
                ? 'border bg-card p-4 transition-opacity hover:opacity-80 sm:text-right'
                : 'border bg-card p-4 transition-opacity hover:opacity-80 sm:col-start-2 sm:text-right'
            }
          >
            <span className="text-[13px] font-semibold text-muted-foreground">
              Dự án tiếp theo →
            </span>
            <span className="mt-1 block text-[15px] font-bold">{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </main>
  );
}