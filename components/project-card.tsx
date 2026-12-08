import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ProjectQuickView } from '@/components/project-quick-view';
import type { Project } from '@/lib/projects';

type Props = { project: Project };

export function ProjectCard({ project }: Props) {
  return (
    <Card className="h-full">
      <CardHeader>
        <p className="font-mono text-xs text-muted-foreground">
          {project.group} · {project.year}
        </p>
        <CardTitle className="text-base leading-snug">
          <Link
            href={`/projects/${project.slug}`}
            className="underline-offset-4 hover:text-primary hover:underline"
          >
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-3">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
          {project.tags.map((tag) => (
            <li key={tag}>#{tag}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="justify-between gap-2 border-t bg-transparent py-3">
        <ProjectQuickView project={project} />
        <Link
          href={`/projects/${project.slug}`}
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Chi tiết →
        </Link>
      </CardFooter>
    </Card>
  );
}