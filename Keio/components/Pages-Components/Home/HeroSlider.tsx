'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { GraduationCap, BookOpen, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSliderProps {
  images: string[];
}

export function HeroSlider({ images }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(
    () => setCurrentSlide((p) => (p === images.length - 1 ? 0 : p + 1)),
    [images.length],
  );
  const prevSlide = useCallback(
    () => setCurrentSlide((p) => (p === 0 ? images.length - 1 : p - 1)),
    [images.length],
  );

  return (
    <section className="relative h-[660px] sm:h-[720px] lg:h-[700px] mt-20 flex flex-col lg:block overflow-hidden bg-gray-900 group w-full max-w-full">
      <div className="absolute inset-y-0 right-0 left-0 lg:left-[400px] z-0 bg-gray-900">
        {images.map((src, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${isActive ? 'opacity-65 lg:opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
            >
              {isActive && (
                <Image
                  src={src}
                  alt="Yokohama Language Consultancy campus and students preparing for Japan"
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  loading={index === 0 ? undefined : 'eager'}
                  quality={60}
                  sizes="(max-width: 1024px) 100vw, calc(100vw - 400px)"
                  className="object-cover lg:object-center"
                />
              )}
            </div>
          );
        })}
        <div className="absolute inset-0 bg-black/60 lg:hidden z-10 pointer-events-none" />
      </div>

      <div className="hidden lg:block absolute z-10 top-1/2 -translate-y-1/2 -left-[525px] w-[1110px] h-[1110px] rounded-full bg-yokohama-red shadow-2xl pointer-events-none" />

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-8 lg:block lg:px-0 lg:w-full pointer-events-none overflow-hidden">
        <div className="w-full max-w-md sm:max-w-lg pointer-events-auto text-white flex flex-col items-center text-center lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-center lg:pb-6 lg:pl-20 lg:pr-6 lg:w-[540px] xl:w-[560px] lg:max-w-none lg:items-start lg:text-left">
          <div className="w-full flex flex-col items-center gap-3.5 sm:gap-4 lg:flex-row lg:items-end lg:justify-between mb-3.5 sm:mb-4">
            <div className="order-1 lg:order-2 shrink-0 w-40 sm:w-48 md:w-52 lg:w-48 xl:w-52 lg:-mr-2 lg:-mb-2">
              <Image
                src="/banners/20years_Logo.webp"
                alt="20+ Years Logo"
                width={330}
                height={220}
                sizes="(max-width: 640px) 160px, (max-width: 1024px) 208px, 208px"
                quality={75}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </div>

            <div className="order-2 lg:order-1 inline-flex items-center space-x-2 bg-black/40 backdrop-blur-sm rounded-full px-4 py-1.5 sm:px-5 sm:py-2 lg:px-4 lg:py-1.5 lg:mb-1 border border-white/20">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-white whitespace-nowrap">
                Admission Open
              </span>
            </div>
          </div>

          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-4xl font-bold mb-3.5 sm:mb-4 leading-tight text-white drop-shadow-md text-center lg:text-left"
          >
            Japanese Language Courses &amp; Study in Japan Consultancy in Pokhara
          </h1>

          <p
            className="text-sm sm:text-base lg:text-lg mb-5 sm:mb-6 lg:mb-7 text-white/95 drop-shadow text-center lg:text-left leading-snug max-w-md lg:max-w-none"
          >
            Learn Japanese, receive expert guidance, and secure admission to top institutions in Japan.
          </p>

          <div className="flex flex-row flex-wrap sm:flex-nowrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 lg:gap-4">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 bg-yokohama-red hover:bg-yokohama-red-dark text-white border border-white/40 px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm xl:text-base font-bold transition-colors shadow-lg"
            >
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="whitespace-nowrap">Explore Courses</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-yokohama-red border border-white px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm xl:text-base font-bold transition-colors shadow-lg"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="whitespace-nowrap">Free Consultation</span>
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button" onClick={prevSlide} aria-label="Previous slide"
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center text-white transition-colors z-30 opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        type="button" onClick={nextSlide} aria-label="Next slide"
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center text-white transition-colors z-30 opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="hidden lg:flex absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 space-x-3 z-30">
        {images.map((_, i) => (
          <button
            key={i} type="button" aria-label={`Go to slide ${i + 1}`}
            onClick={() => setCurrentSlide(i)}
            className={`h-2.5 rounded-full transition-all duration-300 shadow-sm ${i === currentSlide ? 'bg-white w-8' : 'bg-white/50 w-2.5'
              }`}
          />
        ))}
      </div>
    </section>
  );
}
