'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { Project } from '@/lib/projects';

type Props = { project: Project };

export function ProjectQuickView({ project }: Props) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Xem nhanh
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>
            {project.group} · {project.year} · {project.role}
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm leading-relaxed">{project.summary}</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Button asChild>
          <Link href={`/projects/${project.slug}`}>Mở trang chi tiết</Link>
        </Button>
      </DialogContent>
    </Dialog>
  );
}