import type { Metadata } from 'next';
import Link from 'next/link';
import { Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import { NavLinks } from '@/components/nav-links';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import { getSiteUrl } from '@/lib/site';
import { cn } from '@/lib/utils';
import './globals.css';

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Nguyễn Ngọc Tuấn – Portfolio',
    template: '%s · Nguyễn Ngọc Tuấn',
  },
  description:
    'Portfolio cá nhân của Nguyễn Ngọc Tuấn – Sinh viên chuyên ngành Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM: dự án mô phỏng, mạch nhúng Arduino/PLC và phát triển web.',
  openGraph: {
    title: 'Nguyễn Ngọc Tuấn – Portfolio',
    description:
      'Sinh viên chuyên ngành Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM: dự án mô phỏng số, phần cứng nhúng và lập trình web.',
    locale: 'vi_VN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={cn(beVietnam.variable, jetbrainsMono.variable)}
    >
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur-md transition-colors duration-300">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-5 py-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
              <Link
                href="/"
                className="text-left text-[18px] font-bold text-foreground md:justify-self-start"
              >
                Nguyễn Ngọc Tuấn
              </Link>

              <NavLinks />

              <div className="md:justify-self-end">
                <ThemeToggle />
              </div>
            </div>
          </header>

          <div className="flex-1">{children}</div>

          <footer className="border-t py-7 transition-colors duration-300">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 text-center text-[13px] text-muted-foreground sm:flex-row sm:text-left">
              <span>
                © Nguyễn Ngọc Tuấn · 23VLTH, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/ngoctuan-hcmus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  GitHub ↗
                </a>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[13px]">PHY10615</span>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}