'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/data/navigation';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section
      const sections = ['home', 'how-we-work', 'technology', 'services', 'products', 'contact'];
      const scrollPosition = window.scrollY + 120;

      let current = '';
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = sectionId;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Scroll when the section is on this page; otherwise let the link navigate home
  const handleNavClick = (event: React.MouseEvent, href: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(href.split('#')[1]);
    if (element) {
      event.preventDefault();
      element.scrollIntoView();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 py-2.5'
          : 'bg-white border-b border-transparent py-2.5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/#home"
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-600 rounded-lg group"
            onClick={(e) => handleNavClick(e, '/#home')}
            aria-label="HandySof Home"
          >
            <div className="relative h-8 w-[120px] sm:w-[120px] transition-transform duration-200 group-hover:scale-[1.02]">
              <Image
                src="/images/logo-horizontal.png"
                alt="HandySof"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 ml-auto mr-4">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.split('#')[1];
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-2.5 xl:px-3.5 py-1.5 rounded-full text-[0.95rem] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-brand-blue-600 bg-brand-blue-50'
                      : 'text-slate-600 hover:text-brand-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 text-[0.95rem] font-semibold text-white bg-brand-blue-600 rounded-full hover:bg-brand-blue-700 active:bg-brand-blue-800 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-600 focus-visible:ring-offset-2"
            >
              Talk to us
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 hover:text-brand-blue-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-600 touch-manipulation"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs -z-10 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-200/90 px-5 py-5 sm:px-6 sm:py-6 shadow-xl max-h-[calc(100vh-80px)] overflow-y-auto lg:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-1.5 sm:gap-2">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.split('#')[1];
                const isActive = activeSection === sectionId;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'text-brand-blue-600 bg-brand-blue-50/80 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-brand-blue-600 active:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-100">
                <Link
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, '/#contact')}
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-semibold text-white bg-brand-blue-600 rounded-full hover:bg-brand-blue-700 active:bg-brand-blue-800 transition-colors shadow-sm"
                >
                  Talk to us
                </Link>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
