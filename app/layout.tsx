import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.propixelimagery.com'),
  title: {
    default: 'Pro Pixel Imagery | Property, Airbnb, Events, 3D Tours & Floor Plans',
    template: '%s | Pro Pixel Imagery',
  },
  description:
    'Premium visual media for real estate, Airbnb, events, 3D virtual tours, and floor plans. Built for commercial impact and local SEO.',
  openGraph: {
    title: 'Pro Pixel Imagery',
    description:
      'Commercial-grade photography and visual media for properties, stays, and events.',
    url: 'https://www.propixelimagery.com',
    siteName: 'Pro Pixel Imagery',
    type: 'website',
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
