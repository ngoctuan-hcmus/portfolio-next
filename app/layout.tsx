import type { Metadata } from 'next';
import Link from 'next/link';
import { Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import { cn } from '@/lib/utils';
import { getSiteUrl } from '@/lib/site';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import './globals.css';

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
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
    'Portfolio cá nhân của Nguyễn Ngọc Tuấn – Sinh viên ngành Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM: dự án mô phỏng, mạch nhúng Arduino/PLC và phát triển web.',
  openGraph: {
    title: 'Nguyễn Ngọc Tuấn – Portfolio',
    description:
      'Sinh viên ngành Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM: dự án mô phỏng số, phần cứng nhúng và lập trình web.',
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
          <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md transition-colors duration-300">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3.5">
              <Link href="/" className="flex items-center gap-3 rounded-lg p-0.5">
                <svg
                  className="h-8 w-10 shrink-0"
                  viewBox="0 0 88 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    className="fill-foreground"
                    d="M8 48V12H18.5L32.5 33V12H42V48H31.8L17.5 26.5V48H8Z"
                  />
                  <path
                    className="fill-foreground"
                    d="M48 12H80V21H69V48H59V21H48V12Z"
                  />
                  <path
                    d="M6 39H23L29 24L38 45L47 17L55 34H82"
                    className="stroke-primary"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="leading-tight">
                  <span className="block text-sm font-semibold tracking-tight text-foreground">
                    Nguyễn Ngọc Tuấn
                  </span>
                  <span className="block font-mono text-[11px] text-muted-foreground">
                    Physics · Embedded · Web
                  </span>
                </div>
              </Link>

              <nav
                aria-label="Điều hướng chính"
                className="order-3 flex w-full items-center gap-5 overflow-x-auto pb-1 text-sm whitespace-nowrap text-muted-foreground md:order-none md:w-auto md:gap-6 md:overflow-visible md:pb-0"
              >
                <Link
                  href="/"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Trang chủ
                </Link>
                <Link
                  href="/about"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Giới thiệu
                </Link>
                <Link
                  href="/projects"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Dự án
                </Link>
                <Link
                  href="/lab"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Phòng thí nghiệm
                </Link>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Liên hệ
                </Link>
              </nav>

              <ThemeToggle />
            </div>
          </header>

          <div className="flex-1">{children}</div>

          <footer className="border-t py-6 transition-colors duration-300">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 text-xs text-muted-foreground sm:flex-row">
              <span>
                © 2026 Nguyễn Ngọc Tuấn · Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
              </span>
              <span className="font-mono">PHY10615 · Portfolio v3</span>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}