import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Blalock Dental Clinic PC',
  description: 'Experience exceptional dental care with Houston\'s premier 5-star rated dental clinic. Where advanced technology meets compassionate, personalized service for your entire family.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
