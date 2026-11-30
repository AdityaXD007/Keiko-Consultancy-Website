'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Mail, Phone } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollFrame = useRef<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (scrollFrame.current !== null) return;

      scrollFrame.current = window.requestAnimationFrame(() => {
        const nextIsScrolled = window.scrollY > 20;
        setIsScrolled((current) => current === nextIsScrolled ? current : nextIsScrolled);
        scrollFrame.current = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollFrame.current !== null) {
        window.cancelAnimationFrame(scrollFrame.current);
      }
    };
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Courses', path: '/courses' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'News & Notice', path: '/news' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <div className={`bg-yokohama-blue text-white transition-[transform,opacity] duration-300 hidden md:block ${isScrolled ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} className="text-yokohama-white" />
              <span>061-585559</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={14} className="text-yokohama-white" />
              <span>pkryokohama@gmail.com</span>
            </div>
          </div>
          <div>
            <span className="text-gray-200 text-xs">Your Gateway to Japanese Language Proficiency</span>
          </div>
        </div>
      </div>

      <nav
        className={`w-full transform transition-[transform,background-color,box-shadow] duration-300 ${isScrolled ? 'md:-translate-y-9 bg-white shadow-md' : 'translate-y-0 bg-white/95 backdrop-blur-sm'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative w-18 h-18 shrink-0">
                <Image src="/brand/Logo-256.webp" alt="Yokohama Logo" fill className="object-contain" sizes="72px" priority />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-yokohama-dark-text text-base sm:text-lg">YOKOHAMA LANGUAGE</span>
                <span className="text-xs text-gray-600">& TRAINING CONSULTANCY (P) LTD.</span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`transition-colors hover:text-yokohama-red ${pathname === link.path
                    ? 'text-yokohama-red'
                    : 'text-yokohama-dark-text'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="bg-yokohama-red text-white px-6 py-2.5 rounded-lg hover:bg-yokohama-red-dark transition-all shadow-md hover:shadow-lg font-medium"
              >
                Apply Now
              </Link>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden p-2 text-yokohama-dark-text"
            >
              {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-2 transition-colors hover:text-yokohama-red ${pathname === link.path
                    ? 'text-yokohama-red'
                    : 'text-yokohama-dark-text'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block bg-yokohama-red text-white px-6 py-2.5 rounded-lg text-center hover:bg-yokohama-red-dark transition-all font-medium"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
