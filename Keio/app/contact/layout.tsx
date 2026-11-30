import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Our Japanese Language School in Pokhara',
  description: 'Contact Yokohama Language & Training Consultancy in Pokhara, Nepal, about Japanese classes, exam preparation, or study in Japan guidance.',
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
