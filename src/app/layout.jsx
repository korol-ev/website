import { DM_Sans } from 'next/font/google';
import '../styles/index.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-dm-sans',
  display: 'swap'
});

export const metadata = {
  title: 'KOROL | EV Charging Network in India',
  description:
    'Charge your two-wheeler, three-wheeler or electric car with a smarter, simpler charging experience. Built for everyday rides and journeys beyond the city.',
  icons: {
    icon: '/favicon.png?v=2',
    shortcut: '/favicon.png?v=2',
    apple: '/favicon.png?v=2'
  },
  openGraph: {
    title: 'KOROL | EV Charging Network in India',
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
    <html lang="en" className={dmSans.variable}>
      <head>
        <link rel="preload" as="image" href="/frames/ezgif-frame-001.jpg?v=2" />
      </head>
      <body>{children}</body>
    </html>
  );
}
