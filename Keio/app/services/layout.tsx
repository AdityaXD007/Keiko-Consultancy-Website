import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Study in Japan Guidance and Services',
  description: 'Get support with school selection, student applications, and study-in-Japan planning from Yokohama Language & Training Consultancy in Nepal.',
  alternates: { canonical: '/services' },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
