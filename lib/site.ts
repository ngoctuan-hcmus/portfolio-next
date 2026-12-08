// URL gốc của website: dùng cho sitemap, robots và metadataBase.
// Trên Vercel, biến VERCEL_PROJECT_PRODUCTION_URL được tự động cung cấp (không có https://).
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}