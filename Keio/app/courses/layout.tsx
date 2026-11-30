import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Japanese Language Courses in Nepal',
  description: 'Explore beginner and advanced Japanese language courses in Pokhara, Nepal, with classes designed to build practical language skills for study in Japan.',
  alternates: { canonical: '/courses' },
};

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
