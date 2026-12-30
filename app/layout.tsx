import type { Metadata } from 'next';
import '@fontsource/barlow/600.css';
import '@fontsource/barlow/700.css';
import '@fontsource/barlow/800.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Krona Construction & Real Estate',
  description:
    'Full-service architectural design, civil engineering, commercial contracting, and luxury real estate construction.',
  openGraph: {
    title: 'Krona Construction & Real Estate',
    description:
      'Full-service architectural design, civil engineering, commercial contracting, and luxury real estate construction.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krona Construction & Real Estate',
    description:
      'Full-service architectural design, civil engineering, commercial contracting, and luxury real estate construction.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-white text-slate-900 antialiased transition-colors duration-200 dark:bg-[#0d1117] dark:text-slate-100"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
