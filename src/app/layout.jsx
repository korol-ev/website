import { Inter, Outfit } from 'next/font/google';
import '../styles/index.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap'
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap'
});

export const metadata = {
  title: 'KOROL — Electric Mobility & Charging',
  description:
    'KOROL builds connected electric mobility and charging infrastructure for a cleaner, simpler future.',
  openGraph: {
    title: 'KOROL — Electric Mobility & Charging',
    description:
      'Charge your two-wheeler, three-wheeler or electric car with a smarter, simpler charging experience. Built for everyday rides and journeys beyond the city.',
    type: 'website'
  }
};

export const viewport = {
  themeColor: '#070b13'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="preload" as="image" href="/frames/ezgif-frame-001.jpg?v=2" />
      </head>
      <body>{children}</body>
    </html>
  );
}
