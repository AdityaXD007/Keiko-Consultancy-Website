import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Life and School Gallery',
  description: 'View classroom activities, student events, and campus life at Yokohama Language & Training Consultancy in Pokhara, Nepal.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
