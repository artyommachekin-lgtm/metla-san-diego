import type { MetadataRoute } from 'next';
import { SERVICES, LOCATIONS } from '@/constants';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SITE_CONFIG } from '@/src/config/site-config';
import { isRecentCleansPublic, getRecentCleansLastModified } from '@/data/recent-cleans';

// Real "last modified" dates, kept by hand: change a date only when that page's
// content changes. (Before 11/20/2026 every page claimed the build time.)
const CONTENT_UPDATED = '2026-11-20'; // claims and titles fix round
const PAGE_UPDATED: Record<string, string> = {
  '/specials': '2026-11-17',
  // 11/24/2026 focus-area round: five new area pages + the /locations hub
  '/locations': '2026-11-24',
  '/location/clairemont': '2026-11-27',
  '/location/kearny-mesa': '2026-11-30',
  '/location/linda-vista': '2026-11-30',
  '/location/serra-mesa': '2026-11-27',
  '/location/bay-ho': '2026-11-27',
  '/location/bay-park': '2026-11-27',
  '/location/university-city': '2026-11-30',
  '/location/pacific-beach': '2026-11-27',
  '/location/mission-valley': '2026-11-27',
  '/location/la-jolla': '2026-11-27',
  '/about': '2026-11-27',
  // 11/30/2026: Recent Cleans on the five service pages; post-construction entries on three area pages;
  // North Park and Allied Gardens descriptions
  '/service/standard-cleaning': '2026-11-30',
  '/service/deep-cleaning': '2026-11-30',
  '/service/move-in-out-cleaning': '2026-11-30',
  '/service/vacation-rental-cleaning-airbnb': '2026-11-30',
  '/service/post-construction-cleaning': '2026-11-30',
  '/location/north-park': '2026-11-30',
  '/location/allied-gardens': '2026-11-30',
};
const updated = (path: string) => new Date(PAGE_UPDATED[path] ?? CONTENT_UPDATED);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.baseUrl;

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: updated('/'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: updated('/about'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/booking`, lastModified: updated('/booking'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/faq`, lastModified: updated('/faq'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/policies`, lastModified: updated('/policies'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/locations`, lastModified: updated('/locations'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/house-cleaning`, lastModified: updated('/house-cleaning'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/same-day-cleaning`, lastModified: updated('/same-day-cleaning'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/specials`, lastModified: updated('/specials'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: updated('/blog'), changeFrequency: 'weekly', priority: 0.7 },
  ];

  // Service pages
  const servicePages: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${baseUrl}/service/${service.slug}`,
    lastModified: updated(`/service/${service.slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Location pages
  const locationPages: MetadataRoute.Sitemap = LOCATIONS.map((location) => ({
    url: `${baseUrl}/location/${location.slug}`,
    lastModified: updated(`/location/${location.slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Blog posts
  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified || post.datePublished),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Only when 8+ jobs are approved (data/recent-cleans.ts safety switch); dated by the newest approval.
  const recentCleansPages: MetadataRoute.Sitemap = isRecentCleansPublic()
    ? [{ url: `${baseUrl}/recent-cleans`, lastModified: getRecentCleansLastModified() ?? updated('/recent-cleans'), changeFrequency: 'weekly', priority: 0.7 }]
    : [];

  return [...staticPages, ...recentCleansPages, ...servicePages, ...locationPages, ...blogPages];
}
