import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const staticRoutes = ['', '/about', '/projects', '/lab', '/contact'];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      priority: route === '' ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: new Date(),
      priority: 0.6,
    })),
  ];
}