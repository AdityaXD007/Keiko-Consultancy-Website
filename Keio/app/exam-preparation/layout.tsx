import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JLPT and Japanese Exam Preparation in Nepal',
  description: 'Prepare for JLPT, NAT-TEST, J-TEST, and other Japanese language exams with training and guidance in Pokhara, Nepal.',
  alternates: { canonical: '/exam-preparation' },
};

export default function ExamPreparationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
