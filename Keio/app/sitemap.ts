import type { MetadataRoute } from 'next';
import { getAllSlugs } from '@/lib/galleryData';
import { fetchGalleryAlbums } from '@/lib/api/gallery';
import { fetchPosts } from '@/lib/api/posts';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://yokohama.edu.np').replace(/\/+$/, '');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/courses`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/exam-preparation`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/news`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const staticGalleryRoutes: MetadataRoute.Sitemap = getAllSlugs().map((slug) => ({
    url: `${baseUrl}/gallery/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const [galleryAlbums, firstPostPage] = await Promise.all([
    fetchGalleryAlbums(),
    fetchPosts().catch(() => null),
  ]);
  const galleryRoutes: MetadataRoute.Sitemap = galleryAlbums
    .filter((album) => album.is_published)
    .map((album) => ({
      url: `${baseUrl}/gallery/${album.slug}`,
      lastModified: album.updated_at ? new Date(album.updated_at) : undefined,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  const postRoutes: MetadataRoute.Sitemap = [];
  let postPage = firstPostPage;
  let pageNumber = 1;
  while (postPage) {
    postRoutes.push(...postPage.results.map((post) => ({
      url: `${baseUrl}/news/${post.slug}`,
      lastModified: post.updated_at ? new Date(post.updated_at) : new Date(post.created_at),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })));
    if (!postPage.next) break;
    pageNumber += 1;
    postPage = await fetchPosts({ page: pageNumber }).catch(() => null);
  }

  const uniqueRoutes = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const route of [...staticRoutes, ...staticGalleryRoutes, ...galleryRoutes, ...postRoutes]) {
    uniqueRoutes.set(route.url, route);
  }

  return [...uniqueRoutes.values()];
}
