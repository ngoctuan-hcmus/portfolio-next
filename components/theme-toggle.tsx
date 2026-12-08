'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === 'dark';

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label="Chuyển giao diện sáng hoặc tối"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      className="cursor-pointer gap-2 rounded-full px-3 text-xs font-medium"
    >
      <span
        aria-hidden="true"
        className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center"
      >
        <Sun className="absolute inset-0 h-4 w-4 rotate-0 scale-100 opacity-100 transition-all duration-300 ease-out dark:rotate-90 dark:scale-50 dark:opacity-0" />
        <Moon className="absolute inset-0 h-4 w-4 -rotate-90 scale-50 opacity-0 transition-all duration-300 ease-out dark:rotate-0 dark:scale-100 dark:opacity-100" />
      </span>
      <span className="dark:hidden">Sáng</span>
      <span className="hidden dark:inline">Tối</span>
    </Button>
  );
}