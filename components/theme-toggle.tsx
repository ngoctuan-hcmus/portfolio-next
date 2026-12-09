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
      className="h-8 cursor-pointer gap-2 rounded-full border-[#E5C158] bg-[#FEF3C7] px-3.5 text-[13px] font-semibold text-[#78350F] hover:bg-[#FDE68A] hover:text-[#78350F] dark:border-[#4D5059] dark:bg-[#2E3036] dark:text-[#F4F4F5] dark:hover:bg-[#3A3D45] dark:hover:text-[#F4F4F5]"
    >
      <span
        aria-hidden="true"
        className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
      >
        <Sun className="absolute inset-0 h-3.5 w-3.5 rotate-0 scale-100 text-[#B45309] opacity-100 transition-all duration-300 ease-out dark:-rotate-90 dark:scale-50 dark:opacity-0" />
        <Moon className="absolute inset-0 h-3.5 w-3.5 rotate-90 scale-50 text-[#E4E4E7] opacity-0 transition-all duration-300 ease-out dark:rotate-0 dark:scale-100 dark:opacity-100" />
      </span>
      <span className="dark:hidden">Sáng</span>
      <span className="hidden dark:inline">Tối</span>
    </Button>
  );
}