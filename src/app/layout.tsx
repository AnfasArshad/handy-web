import type { Metadata, Viewport } from 'next';
import { Anek_Latin } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/ui/ScrollToTop';

const anek = Anek_Latin({
  axes: ['wdth'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://handysof.com'),
  title: 'HandySof | Technology with security at its heart',
  description:
    'HandySof is a technology company. We build digital platforms that are secure from day one and easy to use, starting with a version you can try within days.',
  keywords: [
    'HandySof',
    'Technology Company',
    'Secure Web Applications',
    'Business Management Systems',
    'Custom Systems',
    'Application Security',
  ],
  authors: [{ name: 'HandySof' }],
  creator: 'HandySof',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://handysof.com',
    title: 'HandySof | Technology with security at its heart',
    description:
      'HandySof is a technology company. We build digital platforms that are secure from day one and easy to use, starting with a version you can try within days.',
    siteName: 'HandySof',
    images: [
      {
        url: '/images/logo-stacked.png',
        width: 1200,
        height: 1200,
        alt: 'HandySof Technologies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HandySof | Technology with security at its heart',
    description:
      'HandySof is a technology company. We build digital platforms that are secure from day one and easy to use, starting with a version you can try within days.',
    images: ['/images/logo-stacked.png'],
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FFFFFF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anek.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white text-slate-800 antialiased font-sans overflow-x-hidden" suppressHydrationWarning>
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-blue-600 focus:text-white focus:rounded-md focus:shadow-md"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 w-full overflow-x-clip">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
