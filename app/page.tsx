import Link from 'next/link';
import { CircularAvatar } from '@/components/circular-avatar';
import { OpticalMedallions } from '@/components/optical-medallions';
import { ProjectCard } from '@/components/project-card';
import { Button } from '@/components/ui/button';
import { getGitHubRepos } from '@/lib/github';
import { projects } from '@/lib/projects';

const GITHUB_USERNAME = 'ngoctuan-hcmus';

export default async function Home() {
  const { repos, error } = await getGitHubRepos(GITHUB_USERNAME);
  const featured = projects.slice(0, 4);

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <section className="pt-2 pb-12">
        <h1>
          <span className="block text-[30px] leading-[1.12] font-normal tracking-[0.01em] uppercase text-[var(--primary-display)] md:text-[56px] md:leading-[1.08]">
            Nguyễn Ngọc Tuấn
          </span>
          <span className="mt-1 block font-serif text-[36px] leading-[1.08] italic text-[var(--primary-display)] md:text-[62px]">
            Portfolio
          </span>
        </h1>

        <div className="mt-9 grid grid-cols-1 items-center gap-6 md:grid-cols-[248px_1fr] md:gap-12">
          <CircularAvatar size="hero" priority />

          <div className="max-w-xl">
            <p className="ed-eyebrow text-primary">Vật lý tin học · ĐH KHTN, ĐHQG-HCM</p>
            <p className="mt-3 text-[17px] leading-[1.68] text-muted-foreground">
              Mình là sinh viên ngành Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM.
              Mình tập trung vào mô phỏng số, thiết kế mạch nhúng Arduino/PLC và xây dựng giao diện
              web rõ ràng, dễ theo dõi dữ liệu.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-10 rounded-sm px-5 text-[15px] font-semibold">
                <Link href="/projects">Xem dự án →</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-10 rounded-sm border-foreground/80 bg-transparent px-5 text-[15px] font-semibold hover:bg-secondary"
              >
                <Link href="/contact">Liên hệ</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Định hướng học tập"
        className="grid grid-cols-1 items-center gap-6 border-y py-10 md:grid-cols-[248px_1fr] md:gap-12"
      >
        <OpticalMedallions idPrefix="home" />
        <p className="font-serif text-[21px] leading-[1.55] sm:text-[25px]">
          Mình kết hợp tư duy định lượng của Vật lý với khả năng trình bày của Web để mỗi số liệu
          đo và đồ án phần cứng đều sáng rõ, cân đối và dễ kiểm chứng.
        </p>
      </section>

      <section
        aria-labelledby="featured-heading"
        className="grid grid-cols-1 items-start gap-6 py-14 md:grid-cols-[248px_1fr] md:gap-12"
      >
        <div>
          <h2
            id="featured-heading"
            className="text-[26px] font-normal tracking-[0.01em] uppercase text-[var(--primary-display)]"
          >
            Dự án
            <span className="block font-serif text-[32px] italic normal-case">tiêu biểu</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">
            Bốn đồ án nổi bật từ mô phỏng truyền nhiệt, thiết kế PCB đến điều khiển PLC và trạm đo
            Arduino.
          </p>
          <Link
            href="/projects"
            className="mt-5 inline-block text-[15px] font-bold text-primary underline underline-offset-4"
          >
            Tất cả {projects.length} dự án →
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {featured.map((project) => (
            <li key={project.id} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="repos-heading" className="border-t pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="repos-heading"
            className="text-[26px] font-normal tracking-[0.01em] uppercase text-[var(--primary-display)]"
          >
            Mã nguồn
            <span className="ml-2 font-serif italic normal-case">GitHub</span>
          </h2>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] text-primary underline-offset-4 hover:underline"
          >
            github.com/{GITHUB_USERNAME} ↗
          </a>
        </div>

        {error ? (
          <p className="mt-5 text-[15px] text-muted-foreground" role="status">
            Hiện chưa tải được danh sách kho mã nguồn ({error}). Xem trực tiếp tại{' '}
            <a
              className="text-primary underline underline-offset-4"
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/{GITHUB_USERNAME}
            </a>
            .
          </p>
        ) : repos.length === 0 ? (
          <p className="mt-5 border bg-card p-5 text-[15px] text-muted-foreground" role="status">
            Chưa có kho mã nguồn công khai nào.
          </p>
        ) : (
          <ul className="mt-5 divide-y border-y">
            {repos.map((repo) => (
              <li key={repo.id}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-1.5 py-4 transition-opacity hover:opacity-75 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <span className="font-mono text-[14px] font-semibold text-primary">
                      {repo.name} ↗
                    </span>
                    {repo.description ? (
                      <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                        {repo.description}
                      </p>
                    ) : null}
                  </div>
                  <p className="shrink-0 text-[13px] text-muted-foreground tabular-nums">
                    <span className="font-mono">{repo.language ?? 'Code'}</span> ·{' '}
                    <span className="font-mono">{repo.stargazers_count}</span> sao ·{' '}
                    <span className="font-mono">{repo.updated_at.slice(0, 7)}</span>
                  </p>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}