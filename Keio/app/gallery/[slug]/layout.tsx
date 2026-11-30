import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategoryBySlug } from '@/lib/galleryData';
import { fetchGalleryAlbumBySlug } from '@/lib/api/gallery';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [album, staticCategory] = await Promise.all([
    fetchGalleryAlbumBySlug(slug),
    Promise.resolve(getCategoryBySlug(slug)),
  ]);
  const title = album?.title || staticCategory?.title;
  if (!title) {
    notFound();
  }

  const description = album?.description || staticCategory?.description;
  return {
    title,
    description,
    alternates: { canonical: `/gallery/${slug}` },
    openGraph: { title, description, type: 'website', url: `/gallery/${slug}` },
  };
}

export default function GalleryCategoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
