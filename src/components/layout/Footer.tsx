import React from 'react';
import Image from 'next/image';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/data/navigation';
import { Mail } from 'lucide-react';
import { LinkedInIcon, GitHubIcon, WhatsAppIcon } from '@/components/ui/Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-900 text-brand-blue-100 pt-12 sm:pt-16 pb-10 sm:pb-12 border-t border-brand-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-8 sm:pb-12 border-b border-brand-blue-700">
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-3.5 sm:space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2 p-1 rounded-lg bg-white/95 px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-teal-500"
              aria-label="HandySof"
            >
              <div className="relative h-7 sm:h-8 w-[115px] sm:w-[125px]">
                <Image
                  src="/images/logo-horizontal.png"
                  alt="HandySof"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </a>
            <p className="text-sm text-brand-blue-200 max-w-sm leading-relaxed">
              A technology company with security at its heart.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-base font-semibold text-white mb-3 sm:mb-4">
              On this page
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-brand-blue-200 hover:text-white transition-colors duration-150 inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Social */}
          <div className="md:col-span-3">
            <h4 className="text-base font-semibold text-white mb-3 sm:mb-4">
              Contact
            </h4>
            <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-lg bg-brand-blue-800 hover:bg-emerald-600 text-brand-blue-100 hover:text-white flex items-center justify-center transition-colors duration-150"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.email}
                aria-label="Email"
                className="w-10 h-10 rounded-lg bg-brand-blue-800 hover:bg-brand-blue-600 text-brand-blue-100 hover:text-white flex items-center justify-center transition-colors duration-150"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-brand-blue-800 hover:bg-sky-600 text-brand-blue-100 hover:text-white flex items-center justify-center transition-colors duration-150"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg bg-brand-blue-800 hover:bg-brand-blue-600 text-brand-blue-100 hover:text-white flex items-center justify-center transition-colors duration-150"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            </div>
            <p className="text-sm text-brand-blue-200 leading-relaxed">
              Email us at{" "}
              <a
                href={SOCIAL_LINKS.email}
                className="text-brand-teal-400 hover:underline break-all"
              >
                handysof@outlook.com
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <p className="pt-6 sm:pt-8 text-sm text-brand-blue-200">
          &copy; {currentYear} HandySof. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
