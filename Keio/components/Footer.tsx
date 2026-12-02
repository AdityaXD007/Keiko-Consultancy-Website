import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Facebook, Instagram, X, Linkedin, Sparkles, ArrowUpRight } from 'lucide-react';
import pocomatDevineersLogo from '@/public/banners/Pocomat Devineers Logo.jpg';
import pocomatLogo from '@/public/banners/Pocomat logo.jpg';

const CONTRIBUTORS = [
  {
    name: 'Aditya Karki',
    initials: 'AK',
    linkedinUrl: 'https://www.linkedin.com/in/aditya-karki-749444290/',
    avatarClass: 'bg-gradient-to-br from-yokohama-red to-[#D9262E] text-white ring-white/20',
  },
  {
    name: 'Ritik Gurung',
    initials: 'RG',
    linkedinUrl: 'https://www.linkedin.com/in/ritik-gurung-54828634b/',
    avatarClass: 'bg-gradient-to-br from-yokohama-gold to-amber-400 text-yokohama-blue-dark ring-white/20',
  },
];

export function Footer() {
  return (
    <>
      <div
        role="region"
        aria-label="Partnered with"
        className="w-full bg-gradient-to-r from-yokohama-blue-light via-[#F5F6FC] to-yokohama-red-light border-t border-yokohama-blue/10 py-8 sm:py-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-yokohama-dark-text mb-5 sm:mb-6">
            Partnered with
          </h2>
          <div className="flex items-center justify-center gap-8 sm:gap-12">
            <a
              href="https://pocomat.com/pocomatdevineers-home"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Pocomat Devineers"
              className="isolate w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-md ring-1 ring-yokohama-blue/10 flex items-center justify-center overflow-hidden p-1 transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={pocomatDevineersLogo}
                alt="Pocomat Devineers"
                className="w-full h-full object-contain mix-blend-multiply"
                sizes="(max-width: 640px) 80px, 96px"
              />
            </a>
            <a
              href="https://pocomat.com/computeracademy-home"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Pocomat Computer Academy"
              className="isolate w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-md ring-1 ring-yokohama-blue/10 flex items-center justify-center overflow-hidden p-2.5 sm:p-3 transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={pocomatLogo}
                alt="Pocomat"
                className="w-full h-full object-contain mix-blend-multiply"
                sizes="(max-width: 640px) 80px, 96px"
              />
            </a>
          </div>
        </div>
      </div>

      <footer className="bg-yokohama-blue text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full p-1 shadow-md flex-shrink-0">
                  <div className="relative w-full h-full">
                    <Image src="/brand/Logo-256.webp" alt="Yokohama Logo" fill className="object-contain" sizes="(max-width: 640px) 80px, 96px" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold">YOKOHAMA LANGUAGE</span>
                  <span className="text-xs text-gray-400">& TRAINING CONSULTANCY (P) LTD.</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Your gateway to study and career opportunities in Japan
              </p>
              <div className="flex space-x-4">
                {/* TODO: Replace placeholder '#' hrefs with actual Yokohama Consultancy social media URLs when available */}
                <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-yokohama-red transition-colors">
                  <Facebook size={20} aria-hidden="true" />
                </a>
                <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-yokohama-red transition-colors">
                  <Instagram size={20} aria-hidden="true" />
                </a>
                <a href="#" aria-label="X (Twitter)" className="text-gray-400 hover:text-yokohama-red transition-colors">
                  <X size={20} aria-hidden="true" />
                </a>
                <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-yokohama-red transition-colors">
                  <Linkedin size={20} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className='grid lg:grid-cols-3 grid-cols-2 sm:grid-cols-2 gap-10 lg:gap-80'>
              <div className='w-[400px]'>
                <h3 className="font-bold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div className='w-[400px]'>
                <h3 className="font-bold mb-4">Courses</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/courses" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      Basic Japanese
                    </Link>
                  </li>
                  <li>
                    <Link href="/courses" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      Intermediate Japanese
                    </Link>
                  </li>
                  <li>
                    <Link href="/courses" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      Advanced Japanese
                    </Link>
                  </li>
                  <li>
                    <Link href="/exam-preparation" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      Exam Preparation
                    </Link>
                  </li>
                  <li>
                    <Link href="/exam-preparation" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                      SSW Full Course
                    </Link>
                  </li>
                </ul>
              </div>

              <div className='w-[400px]'>
                <h3 className="font-bold mb-4">Contact Info</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3 text-sm">
                    <MapPin size={18} className="text-yokohama-red mt-0.5 flex-shrink-0" />
                    <span className="text-gray-400">Chipledhunga, Lalchan Plaza 3F, Pokhara, Nepal </span>
                  </li>
                  <li className="flex items-center space-x-3 text-sm">
                    <Phone size={18} className="text-yokohama-red flex-shrink-0" />
                    <span className="text-gray-400">061-585559</span>
                    <span className="text-gray-400">061-584887</span>
                    <span className="text-gray-400">9812644017</span>
                  </li>
                  <li className="flex items-center space-x-3 text-sm">
                    <Mail size={18} className="text-yokohama-red flex-shrink-0" />
                    <span className="text-gray-400">pkryokohama@gmail.com</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-yokohama-blue-dark/90 p-6 sm:p-8 shadow-xl">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-yokohama-red to-yokohama-gold opacity-85" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-yokohama-red/15 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-yokohama-gold/10 blur-2xl" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-yokohama-gold">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Crafted With Care</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1.5">
                    Meet the Contributors
                  </h3>
                  <p className="text-sm text-gray-300/85 mt-1.5 max-w-md leading-relaxed">
                    Designed and engineered with dedication and creativity to power Yokohama Consultancy&apos;s digital experience.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                  {CONTRIBUTORS.map((contributor) => {
                    const hasExternalLink = Boolean(contributor.linkedinUrl && contributor.linkedinUrl !== '#');
                    return (
                      <a
                        key={contributor.name}
                        href={contributor.linkedinUrl || '#'}
                        target={hasExternalLink ? '_blank' : undefined}
                        rel={hasExternalLink ? 'noopener noreferrer' : undefined}
                        aria-label={`${contributor.name} on LinkedIn`}
                        className="group flex items-center justify-between gap-3.5 rounded-xl border border-white/12 bg-white/[0.06] hover:bg-white/[0.12] hover:border-white/25 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs tracking-wider shadow-inner ring-1 shrink-0 ${contributor.avatarClass}`}
                          >
                            {contributor.initials}
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="text-sm font-semibold text-white leading-tight">
                              {contributor.name}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 group-hover:text-[#70B5F9] transition-colors mt-0.5">
                              Connect on LinkedIn
                              <ArrowUpRight
                                className="w-3 h-3 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>

                        <div className="ml-1 w-8 h-8 rounded-lg bg-[#0A66C2]/20 border border-[#0A66C2]/40 group-hover:bg-[#0A66C2] text-[#70B5F9] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                          <Linkedin size={15} aria-hidden="true" />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">
                © 2026 YOKOHAMA LANGUAGE & TRAINING CONSULTANCY (P) LTD. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-yokohama-red transition-colors text-sm">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
