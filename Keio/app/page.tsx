// app/page.tsx
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  OBJECTIVES, COURSES, SERVICES, WHY_CHOOSE_US, EXAMS, STATS,
  INTAKES, CITIES, REQUIREMENTS, FAQS, HERO_IMAGES,
} from '@/lib/home/content';


// ✅ Use the shared API layer
import { fetchPosts } from '@/lib/api/posts';
import { fetchPopupAnnouncement } from '@/lib/api/popup';
import { HeroSlider } from '@/components/Pages-Components/Home/HeroSlider';
import { PopupModal } from '@/components/Pages-Components/Home/PopopModal';
import dynamic from 'next/dynamic';
const StatsSection = dynamic(() => import('@/components/Pages-Components/Home/StatsSection').then((mod) => mod.StatsSection));
const AboutSection = dynamic(() => import('@/components/Pages-Components/Home/AboutSection').then((mod) => mod.AboutSection));
const ObjectivesSection = dynamic(() => import('@/components/Pages-Components/Home/ObjectiveSection').then((mod) => mod.ObjectivesSection));
const CoursesSection = dynamic(() => import('@/components/Pages-Components/Home/CourseSection').then((mod) => mod.CoursesSection));
const ServicesSection = dynamic(() => import('@/components/Pages-Components/Home/ServiceSection').then((mod) => mod.ServicesSection));
const WhyChooseUsSection = dynamic(() => import('@/components/Pages-Components/Home/WhyChooseUsSection').then((mod) => mod.WhyChooseUsSection));
const ExamPrepSection = dynamic(() => import('@/components/Pages-Components/Home/ExamPrepSection').then((mod) => mod.ExamPrepSection));
const IntakesSection = dynamic(() => import('@/components/Pages-Components/Home/IntakeSection').then((mod) => mod.IntakesSection));
const GallerySection = dynamic(() => import('@/components/GallerySection').then((mod) => mod.GallerySection));
const NewsNoticesSection = dynamic(() => import('@/components/Pages-Components/Home/NewsNoticeSection').then((mod) => mod.NewsNoticesSection));
const TestimonialList = dynamic(
  () => import('@/components/Pages-Components/Home/TestimonialList').then((mod) => mod.TestimonialList),
  { ssr: true },
);
const FaqSection = dynamic(() => import('@/components/Pages-Components/Home/FAQSection').then((mod) => mod.FaqSection));
const FinalCtaSection = dynamic(() => import('@/components/Pages-Components/Home/FinalCtaSection').then((mod) => mod.FinalCtaSection));
import { TESTIMONIALS } from '@/lib/home/Testimonial';

// … all your Home component imports …

export const revalidate = 300;

export default async function HomePage() {
  // ✅ Both fetches go through lib/api/* which:
  //    - Uses API_BASE_URL (server-side env var, never leaks)
  //    - Applies consistent ISR caching
  //    - Returns null/[] gracefully on failure
  const [popup, paginated] = await Promise.all([
    fetchPopupAnnouncement(),
    fetchPosts({ page: 1 }).catch(() => null),
  ]);

  const posts = paginated?.results.slice(0, 6) ?? [];

  return (
    <div className="min-h-screen bg-white w-full max-w-full overflow-x-hidden">
      <Navbar />
      <HeroSlider images={[...HERO_IMAGES]} />
      {popup && <PopupModal popup={popup} />}
      <StatsSection stats={STATS} />
      <AboutSection />
      <ObjectivesSection objectives={OBJECTIVES} />
      <CoursesSection courses={COURSES} />
      <ServicesSection services={SERVICES} />
      <WhyChooseUsSection reasons={WHY_CHOOSE_US} />
      <ExamPrepSection exams={EXAMS} />
      <IntakesSection
        intakes={[...INTAKES]}
        cities={[...CITIES]}
        requirements={[...REQUIREMENTS]}
      />
      <GallerySection />
      <NewsNoticesSection initialPosts={posts} />
      <TestimonialList testimonials={TESTIMONIALS} />
      <FaqSection faqs={FAQS} />
      <FinalCtaSection />
      <Footer />
    </div>
  );
}
