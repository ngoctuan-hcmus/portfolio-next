'use client';

import Image from 'next/image';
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
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 px-2 text-[13px] font-medium text-muted-foreground hover:text-foreground"
        >
          Xem nhanh
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-none border bg-background p-6 sm:max-w-lg">
        <div className="relative h-48 w-full overflow-hidden border bg-card">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, 464px"
            className="object-cover"
          />
        </div>
        <DialogHeader className="mt-1 text-left">
          <p className="ed-eyebrow text-primary">
            <span className="font-mono font-semibold">{String(project.id).padStart(2, '0')}</span> ·{' '}
            {project.group} · <span className="font-mono font-semibold">{project.year}</span>
          </p>
          <DialogTitle className="mt-1 text-[20px] font-bold">{project.title}</DialogTitle>
          <DialogDescription className="text-[15px] text-muted-foreground">
            {project.role}
          </DialogDescription>
        </DialogHeader>
        <p className="text-[15px] leading-[1.6]">{project.summary}</p>
        <ol className="divide-y border-y text-[15px] text-muted-foreground">
          {project.highlights.map((item, idx) => (
            <li key={item} className="flex items-baseline gap-3 py-2.5">
              <span className="font-mono text-[13px] font-bold text-primary">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
        <div className="pt-1">
          <Button asChild className="rounded-sm px-4 text-[15px] font-semibold sm:w-auto">
            <Link href={`/projects/${project.slug}`}>Mở trang chi tiết →</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}