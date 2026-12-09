'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Trang chủ' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/projects', label: 'Dự án' },
  { href: '/lab', label: 'Thí nghiệm' },
  { href: '/contact', label: 'Liên hệ' },
] as const;

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Điều hướng chính"
      className="order-3 flex w-full items-center justify-between gap-2 border-t pt-2.5 text-[14.5px] md:order-none md:w-auto md:justify-self-center md:justify-center md:gap-7 md:border-0 md:pt-0 md:text-[15px]"
    >
      {links.map(({ href, label }) => {
        const active =
          href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'whitespace-nowrap transition-colors',
              active
                ? 'font-bold text-primary underline decoration-[1.5px] underline-offset-[6px]'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}