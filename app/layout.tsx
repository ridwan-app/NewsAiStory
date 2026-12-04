import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ayam Itu Dinosaurus — Studio Motion Grafik 9:16',
  description:
    'Studio motion grafik paper-cutout vertikal 9:16 dengan sinkronisasi audio VO, waveform, dan seamless loop.',
  openGraph: {
    title: 'Ayam Itu Dinosaurus — Studio Motion Grafik 9:16',
    description:
      'Studio motion grafik paper-cutout vertikal 9:16 dengan sinkronisasi audio VO, waveform, dan seamless loop.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayam Itu Dinosaurus — Studio Motion Grafik 9:16',
    description:
      'Studio motion grafik paper-cutout vertikal 9:16 dengan sinkronisasi audio VO, waveform, dan seamless loop.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F5F3EE] text-[#1C1917] font-sans antialiased selection:bg-[#C2410C]/15 selection:text-[#9A3412]"
      >
        {children}
      </body>
    </html>
  );
}
