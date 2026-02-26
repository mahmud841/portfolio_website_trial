import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Your Name | Research Portfolio',
  description: 'Mechanical Engineering Researcher specializing in CFD, Machine Learning, and Embedded Systems. PhD Applicant for Fall 2026.',
  keywords: ['Research', 'CFD', 'Machine Learning', 'Mechanical Engineering', 'PhD', 'BUET'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name | Research Portfolio',
    description: 'Mechanical Engineering Researcher specializing in CFD, Machine Learning, and Embedded Systems.',
    url: 'https://yourportfolio.com',
    siteName: 'Your Name Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name | Research Portfolio',
    description: 'Mechanical Engineering Researcher specializing in CFD, Machine Learning, and Embedded Systems.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-navy-950 text-white overflow-x-hidden">
        {/* Background effects */}
        <div className="fixed inset-0 -z-10">
          {/* Gradient orbs */}
          <div className="absolute top-0 -left-40 w-96 h-96 bg-accent-600/20 rounded-full blur-[128px]" />
          <div className="absolute top-1/3 -right-40 w-96 h-96 bg-teal-500/15 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent-500/10 rounded-full blur-[128px]" />
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
          
          {/* Noise texture */}
          <div className="absolute inset-0 noise-overlay" />
        </div>

        {children}
      </body>
    </html>
  );
}
