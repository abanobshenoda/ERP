import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BME ERP',
  description: 'Internal ERP for BME Pharmaceutical Company',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
