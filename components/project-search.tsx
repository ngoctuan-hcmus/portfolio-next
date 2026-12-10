'use client';

import { Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type FormEvent, useEffect, useRef, useState } from 'react';

type Props = {
  initialQuery: string;
  activeGroup?: string;
};

export function ProjectSearch({ initialQuery, activeGroup }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [prevInitial, setPrevInitial] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);

  if (initialQuery !== prevInitial) {
    setPrevInitial(initialQuery);
    setQuery(initialQuery);
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const buildUrl = (nextQuery: string): string => {
    const params = new URLSearchParams();
    if (activeGroup) params.set('group', activeGroup);
    const trimmed = nextQuery.trim();
    if (trimmed) params.set('q', trimmed);
    const qs = params.toString();
    return qs ? `/projects?${qs}` : '/projects';
  };

  const navigateSearch = (nextQuery: string) => {
    router.replace(buildUrl(nextQuery), { scroll: false });
  };

  const handleChange = (nextValue: string) => {
    setQuery(nextValue);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    const trimmed = nextValue.trim();
    if (trimmed === initialQuery) return;

    timerRef.current = setTimeout(() => {
      navigateSearch(nextValue);
    }, 220);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    navigateSearch(query);
  };

  const handleClear = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setQuery('');
    navigateSearch('');
    inputRef.current?.focus();
  };

  return (
    <form
      action="/projects"
      method="get"
      role="search"
      onSubmit={handleSubmit}
      className="relative w-full max-w-md"
    >
      {activeGroup ? <input type="hidden" name="group" value={activeGroup} /> : null}
      <label htmlFor="project-search" className="sr-only">
        Tìm kiếm dự án
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        ref={inputRef}
        id="project-search"
        name="q"
        type="search"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Tìm theo tên hoặc từ khoá (vd: PCB, PLC, ECG, tản nhiệt)..."
        className="w-full rounded-sm border border-input bg-card py-2.5 pr-9 pl-10 text-[14px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary [&::-webkit-search-cancel-button]:appearance-none"
      />
      {query ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Xoá từ khoá tìm kiếm"
          className="absolute top-1/2 right-2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </form>
  );
}