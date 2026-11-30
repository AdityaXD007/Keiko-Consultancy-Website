import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Yokohama Language & Training Consultancy, a Japanese language school and study-in-Japan guidance center based in Pokhara, Nepal.',
  alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
