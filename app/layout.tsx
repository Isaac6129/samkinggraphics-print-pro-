import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Header } from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import { PrintingBackground } from '@/components/ui/printing-background';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
  themeColor: '#0ea5e9',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  title: 'SamkingGraphics Print Pro - Offline-First Print Management',
  description: 'Professional printing press and graphic design management system with offline capabilities',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'SamkingGraphics Print Pro',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'SamkingGraphics Print Pro',
    title: 'SamkingGraphics Print Pro - Offline-First Print Management',
    description: 'Professional printing press and graphic design management system',
  },
  twitter: {
    card: 'summary',
    title: 'SamkingGraphics Print Pro',
    description: 'Professional printing press and graphic design management system',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </head>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen relative overflow-hidden">
            {/* Printing Environment Background */}
            <PrintingBackground />

            {/* Content */}
            <div className="relative z-10">
              <Header />
              <main className="container mx-auto px-4 py-8">
                {children}
              </main>
            </div>
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}

