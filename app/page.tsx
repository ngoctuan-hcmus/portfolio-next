import Image from 'next/image';
import Link from 'next/link';
import { ProjectCard } from '@/components/project-card';
import { Button } from '@/components/ui/button';
import { getGitHubRepos } from '@/lib/github';
import { projects } from '@/lib/projects';

const GITHUB_USERNAME = 'ngoctuan-hcmus';

export default async function Home() {
  const { repos, error } = await getGitHubRepos(GITHUB_USERNAME);
  const featured = projects.slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <section className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-sm text-primary">Xin chào, mình là</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            Nguyễn Ngọc Tuấn
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Sinh viên Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM. Mình làm mô phỏng
            số, mạch nhúng Arduino/PLC và đang học xây dựng ứng dụng web với React và Next.js.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/projects">Xem dự án</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Liên hệ</Link>
            </Button>
          </div>
        </div>
        <Image
          src="/NgocTuandz.jpg"
          alt="Chân dung Nguyễn Ngọc Tuấn"
          width={200}
          height={200}
          priority
          className="h-40 w-40 rounded-2xl object-cover ring-1 ring-foreground/10 md:h-52 md:w-52"
        />
      </section>

      <section className="mt-16" aria-labelledby="featured-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="featured-heading" className="text-2xl font-semibold tracking-tight">
            Dự án nổi bật
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Tất cả dự án →
          </Link>
        </div>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {featured.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="repos-heading">
        <h2 id="repos-heading" className="text-2xl font-semibold tracking-tight">
          Repo GitHub gần đây
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Dữ liệu được lấy từ GitHub API ngay trên server (cache 10 phút), không cần JavaScript phía
          trình duyệt.
        </p>
        {error ? (
          <p className="mt-4 text-sm text-muted-foreground" role="status">
            Chưa tải được danh sách repo ({error}). Bạn có thể xem trực tiếp tại{' '}
            <a
              className="text-primary underline underline-offset-4"
              href={`https://github.com/${GITHUB_USERNAME}`}
            >
              github.com/{GITHUB_USERNAME}
            </a>
            .
          </p>
        ) : (
          <ul className="mt-4 divide-y border-y">
            {repos.map((repo) => (
              <li key={repo.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                <div>
                  <a
                    href={repo.html_url}
                    className="font-mono text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {repo.name}
                  </a>
                  <p className="text-sm text-muted-foreground">
                    {repo.description ?? 'Chưa có mô tả'}
                  </p>
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  {repo.language ?? '—'} · ★ {repo.stargazers_count}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}