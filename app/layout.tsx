// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import '../styles/desktop.css';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bandlaguda Jagir – Voter ID Team Portal',
  description: 'AIMIM Team Dashboard for Voter ID Application Management',
  manifest: '/manifest.json',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  appleWebApp: {
    capable: true,
    title: 'AIMIM Portal',
    statusBarStyle: 'black-translucent',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#F7F8F5' },
  ],
};

const INIT_SCRIPT = `
(function() {
  try {
    var root = document.documentElement;
    var mq = window.matchMedia('(prefers-color-scheme: dark)');

    function applyTheme() {
      var saved = null;
      try { saved = localStorage.getItem('aimim_theme'); } catch (e) {}
      var useDark = saved === 'dark' ? true : saved === 'light' ? false : mq.matches;
      if (useDark) {
        root.classList.remove('light');
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
        root.classList.add('light');
      }
    }

    applyTheme();

    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function() {
        try { localStorage.removeItem('aimim_theme'); } catch (e) {}
        applyTheme();
      });
    }

    var nav = navigator;
    var conn = nav.connection || nav.mozConnection || nav.webkitConnection;
    var lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
    var lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
    var saveData = !!(conn && conn.saveData);
    if (lowCores || lowMem || saveData) {
      root.classList.add('lite-mode');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}