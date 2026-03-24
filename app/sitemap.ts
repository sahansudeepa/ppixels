import type { MetadataRoute } from 'next';
import { services } from '@/data/site-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.propixelimagery.com';

  const staticPages = ['', '/about', '/services', '/portfolio', '/areas-we-service', '/contact'].map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
    }),
  );

  const servicePages = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...servicePages];
}
