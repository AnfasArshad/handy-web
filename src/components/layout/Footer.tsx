import React from 'react';
import Image from 'next/image';
import { SOCIAL_LINKS } from '@/data/navigation';

const LINKS = [
  { label: 'WhatsApp', href: SOCIAL_LINKS.whatsapp },
  { label: 'Email', href: SOCIAL_LINKS.email },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
  { label: 'GitHub', href: SOCIAL_LINKS.github },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-brand-blue-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
        <Image
          src="/images/logo-horizontal.png"
          alt="HandySof"
          width={918}
          height={268}
          sizes="120px"
          className="h-8 w-auto self-start sm:self-center"
        />
        <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:ml-auto">
          {LINKS.map((link) => {
            const external = link.href.startsWith('https:');
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="inline-block py-1 text-slate-600 hover:text-brand-blue-600 hover:underline underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="text-slate-500">
          &copy; {new Date().getFullYear()} HandySof
        </p>
      </div>
    </footer>
  );
}
