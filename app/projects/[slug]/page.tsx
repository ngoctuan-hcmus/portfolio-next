import type { Metadata } from 'next';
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
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/projects" className="underline-offset-4 hover:text-foreground hover:underline">
          ← Tất cả dự án
        </Link>
      </nav>

      <p className="mt-6 font-mono text-xs text-muted-foreground">
        {project.group} · {project.year}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{project.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.description}</p>

      <dl className="mt-8 grid gap-4 border-y py-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-mono text-xs text-muted-foreground">Vai trò</dt>
          <dd className="mt-1">{project.role}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-muted-foreground">Công nghệ</dt>
          <dd className="mt-1">{project.tags.join(' · ')}</dd>
        </div>
      </dl>

      <h2 className="mt-8 text-xl font-semibold">Tóm tắt</h2>
      <p className="mt-2 leading-relaxed">{project.summary}</p>

      <h2 className="mt-8 text-xl font-semibold">Điểm nhấn</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}